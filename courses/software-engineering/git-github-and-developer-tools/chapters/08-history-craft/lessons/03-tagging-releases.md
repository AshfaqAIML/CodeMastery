---
lesson_id: GIT-GITHUB-AND-DEVELOPER-TOOLS-CH08-L03
title: "Tagging Releases"
chapter_id: GIT-GITHUB-AND-DEVELOPER-TOOLS-CH08
course_id: GIT-GITHUB-AND-DEVELOPER-TOOLS
status: completed
difficulty: "intermediate"
estimated_minutes: 40
order: 3
tags: "git-tag,annotated-tag,lightweight-tag,semantic-versioning,github-releases"
---

# Tagging Releases

## Why this matters

A team finishes a feature, tests the application and decides that this exact version is ready for users. A week later, a bug is reported. Which commit was actually released? Which code should the team inspect or build again?

A **tag** gives a meaningful name to a specific point in Git history. It is like placing a permanent bookmark in a book: the bookmark helps you find the same page again even as the rest of the book grows.

Teams commonly use tags to mark release points such as `v1.0.0`). A tag is different from a branch. A branch usually moves forward as new commits are added. A tag normally stays attached to the commit it identifies.

This lesson explains the two common tag types, how to create and inspect tags, how to share them with a remote and how tags connect to release notes on GitHub.

## Learning objectives

By the end of this lesson, you should be able to:

- Explain how a tag differs from a branch.
- List and inspect tags in a repository.
- Create lightweight and annotated tags.
- Tag a specific commit rather than assuming the current commit is the correct release.
- Push an individual tag or all tags to a remote.
- Verify a signed tag when the project uses signing.
- Explain how tags relate to GitHub releases.
- Use a version-numbering policy such as Semantic Versioning when it fits the project.
- Avoid casually moving or deleting published release tags.

## Prerequisites

You should understand commit history, branches and remotes. Chapter 5 covered pushing and fetching; Chapter 8 Lessons 1 and 2 explained rebasing and rewriting private commit history.

## Tag versus branch

A **branch** is a movable reference to a commit. When you make a new commit while on that branch, the branch normally moves forward to the new commit.

A **tag** is a named reference to a specific object, usually a commit. It normally stays at the same point even while new commits are made on a branch.

Imagine marking the page number of a published edition. The marker should continue to point to that edition even after you begin writing a new chapter. A branch is more like a bookmark that follows your current place as you continue writing.

![A branch advances from one commit to the next, while a release tag remains attached to the chosen release commit.](./tag-versus-branch.svg)

A tag does not create a commit, merge code or publish a release by itself. It labels an existing point in history.

## List tags

To list all tags:

~~~bash
git tag
~~~

To list tags matching a pattern:

~~~bash
git tag --list "v1.*"
~~~

To show a short annotation beside each tag:

~~~bash
git tag --list --format="%(refname:short) %(subject)"
~~~

To display a tag and the commit it points to:

~~~bash
git show v1.0.0
~~~

The example tag name is illustrative. Use a tag that exists in your repository.

## Lightweight tags

A **lightweight tag** is a simple name pointing directly to an object, usually a commit. It contains no separate annotation message or tagger record.

Create one at the current commit:

~~~bash
git tag v1.0.0-test
~~~

Create a lightweight tag for a specific commit:

~~~bash
git tag v1.0.0-test <commit-id>
~~~

Lightweight tags can be useful for temporary local labels or simple references. They do not record the tagger metadata and message provided by an annotated tag.

## Annotated tags

An **annotated tag** is stored as a full Git object. It records a tagger, a date and a message, and it can optionally include a cryptographic signature.

For a release point, an annotated tag is commonly preferred:

~~~bash
git tag -a v1.0.0 -m "First stable release"
~~~

To tag a specific commit:

~~~bash
git tag -a v1.0.0 <commit-id> -m "First stable release"
~~~

Inspect the tag:

~~~bash
git show v1.0.0
git cat-file -t v1.0.0
~~~

The first command shows the tag details and the referenced commit. The second identifies the object type. An annotated tag is a tag object; a lightweight tag points directly to the target object.

For most project releases, an annotated tag gives more useful context than a bare label. Follow the team's release policy.

## Signed tags

A project may require release tags to be signed. A **signed tag** includes a cryptographic signature that can be verified using the configured signing system and trusted key material.

If you have configured a signing key for Git, you can create a signed tag:

~~~bash
git tag -s v1.0.0 -m "First stable release"
~~~

Verify it:

~~~bash
git tag -v v1.0.0
~~~

The exact setup depends on the signing backend and key-management policy. A signature helps verify that the tag was created by someone holding the relevant signing key, but it does not prove that the code is bug-free or that the person had release approval. Trust depends on how the project distributes and verifies public keys.

Do not invent a signing key or copy another person's private key. If a repository requires signed tags, follow its approved key setup instructions.

## Push tags to a remote

Creating a tag locally does not automatically send it to GitHub. Push the individual tag:

~~~bash
git push origin v1.0.0
~~~

Or push all local tags that are not already present on that remote:

~~~bash
git push origin --tags
~~~

For a release workflow, pushing one named tag is often clearer because it makes the intended release point explicit. Use `--tags`) only when you understand which tags are local and ready to share.

Fetch remote tags:

~~~bash
git fetch origin --tags
~~~

List the tags again:

~~~bash
git tag --list
~~~

Branches and tags are separate references. Pushing a branch does not mean every new tag is automatically pushed with it.

## Tag a commit that is not the current HEAD

You do not have to tag the latest commit on your current branch. If the release approval identifies a specific commit, use its full or safely abbreviated hash:

~~~bash
git log --oneline --decorate -10
git tag -a v1.2.0 <approved-commit-id> -m "Release 1.2.0"
git show v1.2.0
~~~

This is important when later development commits have already been added after the version being released. The tag must identify the approved release commit, not simply the newest commit visible at the time you type the command.

Before creating a public release tag, verify:

- The commit belongs to the intended release branch.
- The required tests and release approvals have completed.
- The working tree and release build correspond to that commit.
- The tag name follows the project's version policy.
- The same tag name does not already point somewhere else.

## Tags and detached HEAD

When you check out a tag directly, Git usually places you in a **detached HEAD** state. This means HEAD points to the tagged commit rather than to a branch name.

You can inspect an older release:

~~~bash
git switch --detach v1.0.0
git status
git log --oneline -5
~~~

You can build or test that version. If you start committing while detached, those commits are not attached to a branch name automatically. To keep new work, create a branch:

~~~bash
git switch -c investigate/v1.0.0 v1.0.0
~~~

Return to your normal branch when finished:

~~~bash
git switch main
~~~

Do not confuse a detached HEAD with a broken repository. It is a valid state for inspecting a specific commit.

## Delete or replace a tag carefully

A local tag can be deleted:

~~~bash
git tag -d v1.0.0-test
~~~

A remote tag can be deleted with:

~~~bash
git push origin --delete v1.0.0-test
~~~

Do not treat these commands as routine cleanup for public releases. Deleting or moving a tag can make the same version name identify different code for different users. Published release tags should normally be treated as stable references.

If a tag was created on the wrong commit, follow the project's correction policy. For an unpublished local practice tag, deleting and recreating it may be acceptable. For a public release tag, communicate with maintainers and downstream users before changing anything. Avoid force-updating release tags.

## Version numbers and Semantic Versioning

A **versioning scheme** is a shared rule for naming releases. One widely used convention is **Semantic Versioning**, often shortened to SemVer.

For a public API that follows SemVer, a normal version has the form:

~~~text
MAJOR.MINOR.PATCH
~~~

The usual meaning is:

- **MAJOR:** increase when you make an incompatible change to the public API.
- **MINOR:** increase when you add backward-compatible functionality.
- **PATCH:** increase when you make a backward-compatible bug fix.

Examples:

| Change | Example version increase |
|---|---|
| Backward-compatible bug fix | 2.4.1 → 2.4.2 |
| New backward-compatible feature | 2.4.1 → 2.5.0 |
| Breaking public API change | 2.4.1 → 3.0.0 |

A pre-release label can identify a version that is not yet the stable release, such as `2.5.0-rc.1). A build label can add build metadata, such as `2.5.0+build.7). Build metadata does not change version precedence under the SemVer specification.

SemVer is a convention with defined rules, not a command built into Git. It is most useful when a project has a public API or communicates compatibility to downstream users. A small private script or a course manuscript may use a different scheme if the team documents it clearly.

## Git tags and GitHub releases

A **GitHub release** packages a project version for people to use. It is based on a Git tag and can include release notes and downloadable files.

The tag identifies the commit in Git history. The release page adds human-facing information such as:

- A release title and summary.
- What changed since the previous release.
- Important fixes or known limitations.
- Links to source archives or attached build assets.
- Whether the release is a pre-release.

A tag can exist without a GitHub release. Creating a tag does not itself publish binaries, deploy a website or announce a release. Those are separate steps in the project's release process.

## Worked example: prepare a release tag

Use a disposable repository:

~~~bash
git init tag-practice
cd tag-practice

echo "Version one" > app.txt
git add app.txt
git commit -m "Create first version"

git log --oneline --decorate
git tag -a v1.0.0 -m "First stable version"
git show v1.0.0
git tag --list
~~~

Make another commit:

~~~bash
echo "Small correction" >> app.txt
git add app.txt
git commit -m "Correct app note"
git log --oneline --decorate
git show v1.0.0
~~~

The branch now points to the newer commit, but the tag still identifies the earlier release commit. This demonstrates why a tag is different from a branch.

If the repository has a remote you control, push the tag explicitly:

~~~bash
git push origin v1.0.0
~~~

## Practical exercise: tag a release candidate

In a disposable repository:

1. Create three commits with meaningful messages.
2. List the commits and identify which one represents the release candidate.
3. Create a lightweight tag on one practice commit.
4. Create an annotated tag on the approved release commit.
5. Inspect both tags with `git show`).
6. Compare their object types using `git cat-file -t TAG`).
7. Create another commit and prove that the annotated tag still points to its original commit.
8. If you have a remote you control, push only the named release tag.
9. Check out the tag in detached HEAD state and inspect the old version.
10. Write a short release note explaining the version and what changed.

### Answer guidance

The lightweight tag should point directly to its target object, while the annotated tag should be stored as a tag object with a message and tagger details. The branch should advance after the later commit, but the original tag should continue to identify the release candidate. The pushed tag should be the exact one selected for release.

If you use SemVer, explain why the change is a patch, minor or major update according to the public compatibility contract. If the project uses another scheme, state that scheme instead.

## Common mistakes

- **Thinking a tag moves forward like a branch.** A tag normally stays attached to its target commit.
- **Assuming pushing a branch pushes every tag.** Push the tag explicitly.
- **Creating a release tag at the wrong commit.** Verify the approved commit hash before tagging.
- **Using a lightweight tag for every public release without checking policy.** Annotated tags provide release metadata and are commonly preferred.
- **Thinking a tag is a GitHub release.** A release is a separate GitHub object based on a tag.
- **Assuming a signed tag guarantees code quality.** It verifies a signature under a trust policy, not the correctness of the code.
- **Moving a published tag to a different commit.** This can make a version name ambiguous and disrupt downstream users.
- **Using SemVer when the project has no compatible public API.** Choose and document a versioning scheme appropriate to the project.
- **Committing while detached without creating a branch.** New commits may not remain reachable from a named branch.

## Summary

A tag gives a stable name to a specific point in Git history. Lightweight tags are simple references; annotated tags store metadata and a message, and can be signed. Annotated tags are commonly used for release points.

Push tags explicitly to share them. GitHub releases are based on tags but add release notes and downloadable assets. A release tag should identify the approved commit and normally remain unchanged after publication. Use SemVer when its public compatibility rules fit your project.

## Key terminology

| Term | Meaning |
|---|---|
| Tag | A named reference to a specific Git object, usually a commit. |
| Lightweight tag | A simple tag reference without a separate tag object and annotation. |
| Annotated tag | A tag object with tagger information, date and message, optionally signed. |
| Signed tag | An annotated tag containing a cryptographic signature. |
| Release | A packaged project version, often accompanied by notes and downloadable assets. |
| Semantic Versioning (SemVer) | A version scheme using major, minor and patch numbers to communicate compatibility changes. |
| Pre-release | A version label indicating that a version is not yet the final stable release. |
| Build metadata | Additional version information that does not affect SemVer precedence. |
| Detached HEAD | A state where HEAD points directly to a commit rather than a branch name. |
| Release candidate | A pre-release build proposed for final verification before stable release. |

## Knowledge check

1. What is the main difference between a branch and a tag?
2. What is a lightweight tag?
3. What additional information does an annotated tag store?
4. How do you create an annotated tag named v1.0.0?
5. Does pushing a branch automatically push every local tag?
6. How do you push one tag to origin?
7. Why should you tag an approved commit hash instead of assuming HEAD is correct?
8. What is the difference between a Git tag and a GitHub release?
9. What do MAJOR, MINOR and PATCH represent in SemVer?
10. Why should a published release tag normally remain unchanged?

### Expected answers

1. A branch normally moves as new commits are added; a tag normally stays at a specific point.
2. A simple reference to an object, usually a commit, without annotation metadata.
3. Tagger identity, date and message, and optionally a cryptographic signature.
4. `git tag -a v1.0.0 -m "First stable release"`.
5. No. Tags must be pushed explicitly or through a tag-push command.
6. `git push origin v1.0.0`.
7. The latest commit may include work that was not approved for release.
8. The tag identifies a commit; a GitHub release adds notes and optional downloadable assets around that tag.
9. Major for breaking changes, minor for backward-compatible functionality and patch for backward-compatible fixes.
10. Moving it can cause the same version name to identify different code for different users.

## Further reading

- [Git documentation — git tag](https://git-scm.com/docs/git-tag)
- [Pro Git — Tagging](https://git-scm.com/book/en/v2/Git-Basics-Tagging)
- [Git documentation — git describe](https://git-scm.com/docs/git-describe)
- [Semantic Versioning 2.0.0](https://semver.org/)
- [GitHub Docs — About releases](https://docs.github.com/en/repositories/releasing-projects-on-github/about-releases)
- [GitHub Docs — Managing releases in a repository](https://docs.github.com/en/repositories/releasing-projects-on-github/managing-releases-in-a-repository)
