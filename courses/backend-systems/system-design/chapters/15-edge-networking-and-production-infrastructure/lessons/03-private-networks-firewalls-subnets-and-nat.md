---
lesson_id: SYSTEM-DESIGN-CH15-L03
title: "Private Networks, Firewalls, Subnets and NAT"
chapter_id: SYSTEM-DESIGN-CH15
course_id: SYSTEM-DESIGN
status: in-progress
published: false
difficulty: "Intermediate"
estimated_minutes: 55
order: 3
tags: "system-design,vpc,subnets,firewalls,nat,network-security"
---

# Private Networks, Firewalls, Subnets and NAT

## Lesson Summary

This lesson designs the network boundary around a public application. You will divide a cloud network into public ingress, private application, worker and data zones; trace routes between them; write narrow firewall rules; and provide controlled outbound access using Network Address Translation (NAT) or private service endpoints.

The key design distinction is that **routing determines where packets can go, while firewall policy determines which flows are allowed**. A private subnet is not automatically secure, a NAT gateway is not a full firewall, and a permitted network connection does not grant a user permission to read application data.

## Why This Lesson Matters

A database that is reachable directly from the public internet has a much larger attack surface than one reachable only from the application components that need it. A worker that can connect to every port in every subnet has more opportunity to move laterally after compromise. A payment integration may need outbound HTTPS, but that does not justify unrestricted outbound access from the database tier.

Network design makes these boundaries explicit. It also affects reliability. A missing route can break an application dependency; a shared NAT gateway may become a failure dependency; an overly restrictive rule can stop DNS, certificate renewal, monitoring or security updates.

The goal is not to make every packet impossible. The goal is to define and observe the minimum set of flows required for the product.

## Prerequisites

You should understand IP addresses, CIDR notation at a basic level, TCP ports, the distinction between inbound and outbound traffic, and the roles of an application server and database. A **virtual private cloud (VPC)** is a logically isolated cloud network. A **subnet** is a smaller IP range within that network. A **route table** maps destination address ranges to next hops. A **security group** or workload firewall filters allowed traffic. **Network Address Translation (NAT)** changes address information as packets cross a network boundary.

Cloud providers use different networking terminology and implementations. This lesson uses a common VPC-style model and identifies AWS-specific examples where useful.

## Learning Objectives

By the end of this lesson, you should be able to:

- explain the relationship between a VPC, subnet, route table and network interface;
- distinguish public, private and isolated subnet behavior using routes and address assignment;
- write a least-privilege access matrix for gateway, application, worker and database tiers;
- compare stateful workload firewalls with stateless subnet access-control lists;
- explain how NAT supports outbound access and why it is not a replacement for egress policy;
- design private service connectivity and basic network-flow observability;
- troubleshoot a failed connection by checking DNS, routes, firewall rules, NAT and TLS in order.

## Network Structure and Subnet Design

### VPC and subnet boundaries

A VPC defines an address space and routing environment. Subnets divide that address space into smaller ranges. In many cloud platforms, a subnet is associated with a specific availability zone or failure domain. Placing application instances across separate zones can reduce the risk that one zone failure removes all application capacity.

A common logical layout is:

    Internet
       |
    Internet-facing load balancer
       |
    Public ingress subnets
       |
    Private application subnets
       |                \
    Private worker       Private database subnet
    subnets              |
       \                 |
        ---- Controlled data access

The public edge accepts internet requests. Application instances accept connections from the edge, not from arbitrary internet hosts. Workers run in private subnets and may have different egress needs from synchronous API instances. The database is isolated so only the workloads that require database access can connect.

A subnet is often called **public** when its route table has a path to an internet gateway and resources have the required address assignment and firewall policy to be publicly reachable. A **private** subnet normally lacks direct inbound internet routing for its workloads, but may still have controlled outbound access through NAT or private endpoints. An **isolated** subnet can have no general internet route at all.

These labels are shorthand. Inspect actual route tables, public address assignment, load balancer placement, firewall policy and service endpoints. A private subnet can still reach other connected networks through peering, VPN or transit gateways.

### Route tables select a next hop

A route contains a destination address range and a target. For example:

| Destination | Example target | Meaning |
|---|---|---|
| VPC local range | Local router | Reach other local network ranges |
| Default IPv4 route | NAT gateway | Send unmatched IPv4 traffic through controlled egress |
| Public subnet default route | Internet gateway | Provide an internet route for eligible public resources |
| Private service prefix | Provider endpoint | Reach selected services without a general internet path |

Routers usually prefer the most specific matching route (longest-prefix match). A route table does not grant permission. A packet may have a valid next hop and still be rejected by a firewall or service policy.

IPv4 and IPv6 routes are separate. A default IPv4 route does not automatically configure IPv6 behavior. If a workload has IPv6 addressing, review its IPv6 routes and egress controls independently.

## Firewalls and Access Policy

### Security groups and network ACLs

In AWS, security groups are stateful network filters associated with resources or network interfaces. They allow defined inbound and outbound flows, and return traffic for an allowed connection is tracked. Network access-control lists (network ACLs) apply at the subnet boundary and are stateless: inbound and outbound rules must both account for the flow and return traffic.

This distinction is provider-specific. Other platforms may use different names or semantics. Always verify the firewall behavior of the actual cloud platform.

A useful way to write a network rule is as a flow tuple:

- source;
- destination;
- protocol;
- destination port;
- direction;
- purpose;
- required encryption;
- owner and review date.

Avoid broad rules such as “all protocols from every address”. A rule should express one necessary connection. Where workload-level identity is available, prefer references to an approved security group or workload identity over a large, manually maintained address range.

### Example access matrix

For a service with an API, a background worker, a database and an external payment provider:

| Source | Destination | Protocol/port | Direction | Purpose |
|---|---|---|---|---|
| Internet client | Public load balancer | TCP 443 | Inbound | HTTPS application traffic |
| Load balancer | API instances | TCP 8443 | East-west | Forward application requests |
| API instances | Database | TCP 5432 | East-west | Authorised application data access |
| Worker instances | Database | TCP 5432 | East-west | Background job state |
| Worker instances | Payment provider | TCP 443 | Egress | Payment API requests |
| Monitoring agent | Telemetry endpoint | Provider-specific TLS | Egress | Metrics/log forwarding |
| Internet client | Database | Any | Deny | No direct public database access |

This table is an example, not a universal port prescription. Your application may use different ports, separate data stores, database proxies, or private endpoints. The important property is that every permitted flow has a named purpose.

### Default deny and rule operations

Default-deny rules reduce unintended connectivity, but they require operational discipline. Before tightening access, inventory required DNS, certificate renewal, package updates, monitoring, backups, time synchronization and dependency calls. Roll out policy changes in stages, inspect flow logs and keep a controlled emergency rollback path.

Network policy is not identity authorization. A user who can reach the application still needs application-level authentication and resource authorization. Likewise, a workload allowed to connect to a database should use its own database credentials and least-privilege database role.

## NAT and Controlled Egress

### What NAT does

Network Address Translation rewrites address information as packets cross a boundary. A common cloud NAT service allows a private IPv4 workload to initiate an outbound connection to an external destination. The return packets for that established flow are mapped back to the private workload. An unsolicited internet host cannot use the NAT gateway as a direct inbound path to initiate a new connection to that private workload.

NAT is useful for controlled outbound needs such as package repositories, external APIs or telemetry services. But NAT does not decide whether a destination is trustworthy. A compromised workload may still attempt to exfiltrate data through an allowed outbound path.

Egress controls can include:

- firewall rules limiting permitted destinations and ports;
- an outbound proxy with an allowlist and audit trail;
- DNS filtering or domain policy where appropriate;
- TLS certificate validation;
- private service endpoints to approved cloud services;
- secrets controls preventing credentials from being exposed to untrusted processes;
- alerts for unexpected destination patterns and data volume.

### NAT availability and cost

A NAT service may be zonal, regional or provider-specific. A single shared NAT gateway can become a throughput, connection or failure dependency. Cross-zone traffic may also affect cost and latency. Consider whether each zone needs its own egress path or whether a resilient regional service is appropriate.

Do not add NAT automatically when a private service endpoint can provide the required connectivity without a general internet route. Conversely, do not assume a private endpoint is available for every dependency or region.

IPv6 egress may use different mechanisms, such as an egress-only internet gateway or provider-specific IPv6 firewall. Do not assume IPv4 NAT policy automatically protects IPv6 traffic.

## Worked Example — Secure Network for an Online Store

An online store has a public API, application instances, a worker processing orders and a relational database.

The team chooses three network tiers:

- **Public ingress:** only the public load balancer accepts inbound HTTPS from the internet.
- **Private application and worker:** application instances accept connections only from the load balancer. Workers accept no public inbound traffic. Both can reach the database on the required port, but the worker has its own controlled outbound policy.
- **Private data:** the database accepts only the application and worker database connections. It has no general route to the public internet.

A sample egress policy permits worker HTTPS requests to the payment provider through a controlled path. The database does not need to call the payment provider. It should not inherit the worker's outbound permission simply because both components are in the same VPC.

### Troubleshooting a failed payment call

When a worker cannot reach the payment provider, do not immediately open all egress. Trace the path:

1. Does DNS resolve the provider hostname from the worker environment?
2. Does the route table have a next hop for the destination?
3. Does the security group or firewall allow the outbound protocol and port?
4. Is the NAT or proxy path healthy and within connection capacity?
5. Does the destination allow the source egress address?
6. Does TLS certificate validation succeed?
7. Does the provider return an application-level error after the network connection succeeds?

Each step distinguishes a name-resolution problem, routing problem, policy block, egress failure, TLS failure or provider/API failure.

## Practical Activity — Build a Network Access Matrix

Create a network diagram for a gateway, API service, worker, relational database, object storage and payment provider. Place each resource into an appropriate network zone. Create a flow matrix for every required connection and identify denied paths.

For each allowed flow, state source, destination, protocol, port, purpose, direction, encryption, logging and owner. Add at least three negative cases: public client to database, worker to an unapproved destination, and one application service reaching a port it does not need.

**Acceptance criteria:** The database has no public access path; application and worker roles have distinct access requirements; route tables and firewall rules are not confused; NAT/egress behavior is explained; and the troubleshooting path distinguishes DNS, routing, firewall, NAT, TLS and application errors.

## Common Mistakes and Misconceptions

### Calling a subnet private because of its name

A subnet name has no security effect. Inspect its routes, addresses, connected networks and policy.

### Treating a route as permission

A route selects the next hop. Firewall rules and endpoint authorization still decide whether the flow is allowed.

### Allowing all east-west traffic

A compromised workload should not automatically reach every database and service. Use narrow source/destination rules and workload-level identity.

### Assuming NAT is a firewall

NAT controls address translation and connection mapping; it is not a full egress security policy. Restrict, observe and review outbound destinations.

### Forgetting IPv6 and private connectivity

IPv6 routes and egress controls must be designed separately. Private service endpoints can reduce internet-path dependency where supported.

### Applying stateless ACL rules like stateful rules

A stateless filter may require explicit reverse-flow rules. Confirm the platform semantics and test both directions.

## Knowledge Check With Answer Guidance

**What makes a subnet public in a common VPC model?**

Answer guidance: Its routing and addressing configuration provides a path to an internet gateway, and workloads have the address and firewall configuration needed for public reachability. The name alone is irrelevant.

**Why does a route table not replace a firewall?**

Answer guidance: The route table selects a next hop for matching destination traffic. A firewall or security policy determines whether that flow is permitted.

**How do security groups differ from network ACLs in AWS?**

Answer guidance: Security groups are stateful resource/network-interface filters. Network ACLs are stateless subnet-level filters and require inbound and outbound rules. Verify other providers' semantics.

**Why might a worker need outbound HTTPS while the database should not?**

Answer guidance: The worker calls an external payment API; the database stores application state and should not inherit unrelated egress capability. Separate access by workload responsibility.

**A payment API call fails after a network change. What should be checked first?**

Answer guidance: Trace DNS, routing, firewall, NAT/proxy health, provider allowlist and TLS in order. Do not open all ports as a first response.

## Assessment and Expected Learning Outcome

Submit a network segmentation diagram, an allow/deny access matrix and a short troubleshooting runbook. A successful design exposes only necessary ingress, isolates application and data tiers, provides controlled egress and explains the difference between network reachability and identity authorization.

Suggested scoring: segmentation 25%; route/firewall correctness 25%; egress and NAT design 20%; least privilege and observability 20%; troubleshooting clarity 10%.

## Glossary

- **CIDR:** Notation describing an IP address range and prefix length.
- **Egress:** Outbound traffic leaving a workload or network.
- **Firewall:** Control that allows or denies traffic based on policy.
- **NAT:** Network Address Translation; rewriting address information as packets cross a boundary.
- **Network ACL:** Subnet-level access-control list; stateless in AWS.
- **Route table:** Rules mapping destination prefixes to next hops.
- **Security group:** Stateful network filtering policy in AWS associated with a resource/network interface.
- **Subnet:** Smaller IP range within a VPC or virtual network.
- **VPC:** Logically isolated virtual network in a cloud environment.
- **Private endpoint:** Provider-managed path to a service that avoids general public-internet routing.

## Further Reading and References

- AWS, *VPC Basics*: https://docs.aws.amazon.com/vpc/latest/userguide/vpc-subnet-basics.html
- AWS, *Configure Route Tables*: https://docs.aws.amazon.com/vpc/latest/userguide/VPC_Route_Tables.html
- AWS, *Infrastructure Security in Amazon VPC*: https://docs.aws.amazon.com/vpc/latest/userguide/infrastructure-security.html
- AWS, *Subnets for Your VPC*: https://docs.aws.amazon.com/vpc/latest/userguide/configure-subnets.html
- Google Cloud, *Virtual Private Cloud Overview*: https://cloud.google.com/vpc/docs/overview

These references describe provider-specific implementations. The course concepts generalize, but exact subnet, firewall, NAT and endpoint behavior must be checked against the selected provider.

## Topic-Specific Visual

![Private Networks, Firewalls, Subnets and NAT: public edge, private application and data subnets, firewall rules and controlled NAT egress.](../assets/svg/03-private-networks-firewalls-subnets-and-nat.svg)

**Figure 15.3:** The diagram separates public ingress from private application and data subnets. It also shows that controlled NAT is an outbound path, not a public inbound route to the private workloads.

Read the diagram from left to right. Public clients reach the public edge. The application subnet receives only approved ingress. The data subnet is further restricted to database flows from authorized application components. The lower path represents controlled outbound access through NAT; it does not grant every workload unrestricted internet access. Use the access matrix in this lesson to define which arrows are allowed and which are deliberately absent.

## Status

- Manuscript: revised learner-facing lesson with network-tier model, access matrix, NAT/egress explanation, troubleshooting procedure and specific visual walkthrough.
- Review: subject-matter and technical review still required.
- Publication: unpublished; website integration and live verification not performed.
