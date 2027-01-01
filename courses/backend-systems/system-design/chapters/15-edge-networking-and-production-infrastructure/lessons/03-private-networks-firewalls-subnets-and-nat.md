---
lesson_id: SYSTEM-DESIGN-CH15-L03
title: "Private Networks, Firewalls, Subnets and NAT"
chapter_id: SYSTEM-DESIGN-CH15
course_id: SYSTEM-DESIGN
status: in-progress
published: false
difficulty: "Intermediate"
estimated_minutes: 40
order: 3
tags: "system-design,architecture,backend,networking,infrastructure"
---

# Private Networks, Firewalls, Subnets and NAT

## Lesson Summary

Private Networks, Firewalls, Subnets and NAT — a complete lesson on the chapter's specified concepts, worked scenario and design task.

## Prerequisites

Review the preceding System Design chapters and the concepts named in this lesson's outline. Specialist terms are explained before use.

## Learning Objectives

By the end, learners can explain the listed concepts, trace the relevant request/data/control path, apply the technique to the worked scenario, identify trade-offs and diagnose a failure mode.

## Concept Coverage and Teaching Notes

A virtual private cloud (VPC) is a logically isolated virtual network in a cloud environment. It has an address range, routing and connectivity resources. A subnet is a smaller IP range carved from that network and placed within a network zone or availability zone, depending on provider. A subnet is commonly called public when its route table provides a path to an internet gateway and resources have addressing and rules for public reachability. A private subnet does not provide direct inbound internet routing to workloads. The label alone does not make a workload safe: public IP assignment, routes, firewalls, load balancers and service configuration all matter.

Separate public ingress, private application and private data tiers. A public load balancer receives internet traffic; application instances accept traffic only from that load balancer; databases accept only required application sources on the database port.

A route table maps destination ranges to next hops. A subnet table may include a local route, a default route to an internet gateway, a route to NAT or private connectivity to another network. Routers generally choose the most specific matching prefix (longest-prefix match). A route says where packets should go; it does not itself authorize traffic.

A security group is commonly a stateful virtual firewall associated with a network interface or workload. It permits defined inbound/outbound flows and tracks return traffic. A network ACL is commonly a stateless subnet-level filter. It may allow or deny traffic and must account for both directions, including ephemeral return ports. Exact semantics vary by provider. Think in terms of a flow tuple: source, destination, protocol, port and direction. Public ingress might allow TCP 443 to the load balancer. App tier might allow TCP 8443 only from the load-balancer group. Database tier might allow TCP 5432 only from application tier. Avoid broad rules such as all protocols from 0.0.0.0/0.

A firewall enforces traffic policy at a boundary: host, workload, subnet, perimeter or application layer. An access-control list is a rule set allowing or denying traffic based on source, destination, protocol and port. Rules should be least-privilege, documented and reviewed. Default-deny is useful when operationally practical, but pair it with observability and a controlled process for requesting flows. Overly broad rules are risky; overly narrow rules can break DNS, certificate renewal, package updates, monitoring or dependency calls.

Network policy is not identity authorization. A permitted connection does not prove that a user or service may read a record. Combine network controls with authentication, authorization, encryption and application validation.

Network address translation (NAT) rewrites address information as packets cross a boundary. A common cloud NAT gateway lets private-subnet instances initiate outbound IPv4 connections while preventing unsolicited internet hosts from initiating a new connection directly to those instances. Return packets for an established flow map back to the private workload. NAT is useful for package repositories and third-party APIs. It is not a firewall replacement and does not make outbound destinations trustworthy. Use egress filtering, allowlists where feasible, DNS controls, TLS validation, proxy logging and secrets management. Private service endpoints may avoid public internet/NAT paths.

NAT gateways can be zonal or regional depending on provider. Availability, throughput, connection limits and billing matter. A single shared NAT may create a failure dependency or cross-zone cost. Design egress per failure domain or use a resilient regional service when appropriate.

## Worked Example

 public gateway, two application pools, workers and PostgreSQL. Allow Internet→gateway TCP 443; gateway→API TCP 8443; API→database TCP 5432; worker→database TCP 5432; worker→payment provider TCP 443 through controlled egress. Deny database→internet by default and deny direct internet access to API/worker/database nodes. If payment calls fail after egress controls, inspect DNS, route table, NAT health, outbound rules, TLS and provider allowlists. Do not fix it by opening every port.

## Practical Activity

 create a network diagram and access matrix for gateway, API, worker, database and payment provider. For each flow specify source, destination, protocol, port, direction, purpose, encryption and logging. Mark denied flows and include an egress-failure troubleshooting sequence.

## Common Mistakes and Misconceptions

 public database exposure increases attack surface; broad east-west rules enable lateral movement; routing is not authorization; NAT is not a complete security boundary; stateless ACLs need return-flow rules.

## Knowledge Check With Answer Guidance

 a private subnet's routing/addressing does not expose workloads directly to unsolicited internet ingress; workers need narrowly scoped outbound access for APIs/packages/telemetry; security groups are commonly stateful workload-level allow controls while ACLs are stateless subnet-level allow/deny controls; route tables select next hops but do not grant permission.

## Assessment and Expected Learning Outcome

 submit secure network diagram and access matrix. Expose only public gateway, isolate app/data tiers, specify narrow flows, provide controlled egress and explain debugging. Score segmentation 30%, least privilege 30%, egress 20%, clarity 20%.

## Glossary

 VPC logically isolated cloud network; CIDR notation for IP range; subnet subdivision; route table destination-to-next-hop rules; security group stateful workload policy; network ACL stateless subnet filter; firewall traffic control; NAT network address translation; egress outbound traffic.

## Further Reading

 [AWS VPC basics](https://docs.aws.amazon.com/vpc/latest/userguide/vpc-subnet-basics.html), [AWS route tables](https://docs.aws.amazon.com/vpc/latest/userguide/VPC_Route_Tables.html), [AWS VPC security](https://docs.aws.amazon.com/vpc/latest/userguide/infrastructure-security.html), [AWS network ACLs](https://docs.aws.amazon.com/vpc/latest/userguide/vpc-network-acls.html), [Google Cloud VPC](https://cloud.google.com/vpc/docs/overview).

## Topic-Specific Visual

![Private Networks, Firewalls, Subnets and NAT.](../assets/svg/03-private-networks-firewalls-subnets-and-nat.svg)

**Figure 15.3:** Dedicated chapter diagram. Use it alongside the request-flow explanation above.

## Status

- Specification: in-progress.
- Learner-facing manuscript: drafted; awaiting subject-matter and technical review.
- Publication: false.
- Website integration and live verification: not performed.
