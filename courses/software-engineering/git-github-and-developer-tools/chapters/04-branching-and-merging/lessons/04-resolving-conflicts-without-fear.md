---
lesson_id: GIT-GITHUB-AND-DEVELOPER-TOOLS-CH04-L04
title: "Resolving Conflicts without Fear"
chapter_id: GIT-GITHUB-AND-DEVELOPER-TOOLS-CH04
course_id: GIT-GITHUB-AND-DEVELOPER-TOOLS
status: completed
difficulty: "beginner"
estimated_minutes: 45
order: 4
tags: "git-merge-conflicts,conflict-markers,merge-abort,conflict-resolution"
---

# Resolving Conflicts without Fear

## Why this matters

A merge can combine branch changes automatically when Git can determine a safe result. Sometimes two branches change the same part of a file in different ways. Git cannot know which version the project should keep, so it pauses and asks you to decide.

This is a **merge conflict**. It is not proof that your repository is broken, and it does not mean your work has been lost. It means Git found a situation that needs a human decision.

Imagine two people editing the same paragraph in a shared document. One rewrites the paragraph to explain a deadline; the other rewrites it to explain a delivery date. A document editor cannot always know how to combine the sentences. Someone must read both versions and write a final paragraph that makes sense.

Git gives you the two versions and marks the area that needs attention. Your job is to understand the intended result, edit the file, check it and tell Git the conflict has been resolved.

## Learning objectives

By the end of this lesson, you should be able to:

- Explain why a merge conflict happens.
- Recognise the standard conflict markers in a text file.
- Explain what HEAD and the incoming branch mean during a merge.
- Resolve a simple content conflict by editing the file.
- Stage a resolved file and complete the merge.
- Use `git status` to identify unresolved paths.
- Abort a merge safely when you need to return to the pre-merge state.
- Verify the result rather than assuming a clean merge means correct software.

## What causes a conflict?

Git compares the branch tips with their common ancestor. If changes do not overlap in a way Git can combine automatically, the merge may stop with a conflict.

Conflicts can happen when:

- both branches edit the same lines differently;
- both branches add a file with the same path but different contents;
- one branch deletes a file while the other modifies it;
- file and directory changes overlap;
- binary files or complex renames cannot be combined automatically.

Not every edit to the same file creates a conflict. If one branch changes the first paragraph and the other changes a separate paragraph, Git can often combine the edits. The important issue is whether Git can determine a result from the changes, not merely whether the file name is the same.

A conflict is Git refusing to guess when the result is ambiguous.

## Understand the conflict markers

![Conflict-resolution sequence: inspect both sides, edit the final result, stage it, continue the merge and verify with review and tests; alternatively abort the merge.](./04-merge-conflict-resolution.svg)

For a simple text conflict, Git may place markers like these in the file:

~~~text
<<<<<<< HEAD
Status: Approved
=======
Status: Ready
>>>>>>> feature/status
~~~

The markers identify the two competing versions:

- `<<<<<<< HEAD` starts the version from the branch currently checked out — the destination branch.
- The line `=======` separates the two sides.
- `>>>>>>> feature/status` ends the incoming version from the branch you asked Git to merge.

The labels may differ depending on the branch names and the merge operation. Remember the rule: **HEAD is the current checked-out side; the incoming side is the branch being merged.**

The marker lines are not part of your final program or document. They are temporary instructions showing you the conflict area. You must remove them when you write the final result.

A conflict does not always contain only one small block. A file may have several conflict regions, and Git may mark more than one file as unresolved.

## Worked example: resolve a content conflict

We will deliberately create a conflict in a disposable repository. Do not run this exercise inside an important project.

### Step 1 — Create a practice repository

Run:

~~~bash
mkdir conflict-practice
cd conflict-practice
git init
~~~

If your Git installation uses a different initial branch name, you can check it with:

~~~bash
git branch --show-current
~~~

For the rest of the example, assume the branch is called `main`. If yours has another name, use that name in the commands.

Create a file named `status.txt` with:

~~~text
Status: Draft
~~~

Stage it and create the first commit:

~~~bash
git add status.txt
git commit -m "Add initial status"
~~~

This commit is the common ancestor from which our two lines of work will start.

### Step 2 — Create the incoming feature branch

Create and switch to a branch:

~~~bash
git switch -c feature/status
~~~

Edit `status.txt` so it says:

~~~text
Status: Ready
~~~

Commit that change:

~~~bash
git add status.txt
git commit -m "Mark status as ready"
~~~

The feature branch now has a new commit.

### Step 3 — Make a different change on main

Switch back to the original branch:

~~~bash
git switch main
~~~

Edit the same line in `status.txt`, but choose a different value:

~~~text
Status: Approved
~~~

Commit the main-branch change:

~~~bash
git add status.txt
git commit -m "Approve the status"
~~~

The branches have now diverged. Each branch changed the same line differently after the shared starting commit.

### Step 4 — Start the merge

You are on main, which is the destination branch. Ask Git to merge the feature branch into it:

~~~bash
git merge feature/status
~~~

Git should report a content conflict in `status.txt`. It stops before creating the final merge commit.

Check the state:

~~~bash
git status
~~~

Git should tell you that the merge has not completed and identify the conflicted path.

### Step 5 — Read the conflict carefully

Open `status.txt`. It may look like:

~~~text
<<<<<<< HEAD
Status: Approved
=======
Status: Ready
>>>>>>> feature/status
~~~

Do not simply delete the first side or the second side because it appears above or below the divider. Understand what each side means.

- The current main branch says Approved.
- The incoming feature branch says Ready.

For the practice project, decide that the final status should be:

~~~text
Status: Approved and ready for review
~~~

Replace the entire conflict block with that one final line. Remove all marker lines.

The chosen sentence is an example decision for this exercise. In a real project, ask what the application or document is supposed to do. Sometimes one side is correct; sometimes both changes should be combined; sometimes the final result should be a third solution.

### Step 6 — Stage the resolved file

After editing and saving, stage the file:

~~~bash
git add status.txt
~~~

Staging tells Git that you have resolved the conflict in this path and are accepting the current file content as the merge result.

Check the status:

~~~bash
git status
~~~

The unresolved path should no longer be listed as unmerged. Review the changes and staged state before finishing.

### Step 7 — Complete the merge

Run:

~~~bash
git merge --continue
~~~

Git completes the merge, normally opening the configured text editor with a proposed merge-commit message. Save and close the editor to finish. You can also use `git commit` during a merge after all conflicts have been resolved and staged.

Now verify:

~~~bash
git status
git log --oneline --decorate --graph --all
git show --stat HEAD
~~~

The new merge commit should connect the main and feature/status histories. The working tree should be clean if no other changes remain.

## What if I need to stop?

Sometimes you start a merge, see the conflicts and decide that you should not proceed. You can abort the merge:

~~~bash
git merge --abort
~~~

This asks Git to return the repository to the state it had before the merge began.

The safest time to use this is when you started the merge with a clean working tree. If you had uncommitted changes before starting, recovery can be more complicated. This is why the course recommends committing or safely preserving your work before a merge.

Aborting does not mean the source branch is deleted. It simply cancels the merge attempt on the current branch.

## Common conflict shapes

### Both sides edit the same area

This is the example you just completed. Each branch changed the same line differently. Git leaves conflict markers in the text file for you to resolve.

### Both sides add the same path

Imagine both branches start from a commit that does not contain `guide.md`. One branch adds `guide.md` with setup instructions; the other adds a different `guide.md` with usage instructions.

Git cannot assume which complete file is correct. You must combine or choose the required content, stage the final file and complete the merge.

### One side deletes while the other modifies

Imagine main deletes `old-guide.md`, while a feature branch edits that file to update the instructions. Git cannot automatically decide whether the file should exist or be removed.

You need to consider the intended result. Perhaps the new instructions belong in a replacement file. Perhaps the deletion was intentional. Decide, edit the project structure and stage the resolved path changes.

The important lesson is that conflict resolution is a product decision as well as a Git operation.

## A second example: use status as your checklist

When a merge stops, do not guess which file needs attention. Run:

~~~bash
git status
~~~

Git reports the paths that are unmerged. Resolve each one.

After editing, stage the resolved paths:

~~~bash
git add path/to/file
~~~

When all conflicts are resolved, run:

~~~bash
git status
git diff --staged
~~~

Review the result. Then complete the merge:

~~~bash
git merge --continue
~~~

If Git still reports unmerged paths, one or more conflicts have not been resolved and staged. Return to the named files and finish them.

For a deeper inspection, you can run:

~~~bash
git ls-files -u
~~~

This displays the unmerged index entries. During a three-way conflict, Git may keep up to three versions for a path in the index:

- Stage 1: the common ancestor's version.
- Stage 2: the current HEAD version.
- Stage 3: the incoming merge version.

This is an advanced inspection tool. Beginners can normally resolve a conflict using the working-tree markers and `git status`.

## Conflict resolution is not finished until you verify it

Once Git accepts the resolution, it knows that the merge operation has been completed. It does not know whether your chosen wording, code or business logic is correct.

After finishing a merge:

1. Read the files you resolved.
2. Search for leftover conflict marker lines if appropriate.
3. Review the merge commit's changes.
4. Run the project's tests or build.
5. Check the resulting history.

For code, run the tests that cover the affected behaviour. For documentation, read the combined text from beginning to end. A merge can be technically complete and still contain a logical mistake.

## Practical exercise: resolve three different conflicts

Use separate disposable repositories or make a fresh copy between scenarios. Do not use important project folders.

**Scenario A — Same-line changes**

1. Create and commit `notes.txt` with one line.
2. Create a feature branch and change the line.
3. Switch to main and change the same line differently.
4. Commit both sides.
5. Merge the feature branch into main.
6. Resolve the conflict with a sensible final sentence.
7. Stage the file and complete the merge.

**Scenario B — Both sides add the same file**

1. Create and commit a repository without `guide.md`.
2. Create a feature branch and add `guide.md` with one paragraph.
3. Switch to main and add a different `guide.md).
4. Commit both versions and merge the feature branch into main.
5. Inspect the conflict, write a final guide that preserves the useful information and complete the merge.

**Scenario C — Delete versus modify**

1. Create and commit `old-guide.md`.
2. Create a feature branch and modify the file.
3. Switch to main and delete the file.
4. Commit both changes and merge.
5. Decide whether the file should be retained, replaced or removed.
6. Resolve the path conflict, stage the result and complete the merge.

### Answer guidance

Scenario A should produce a conflict because the same line was changed differently. Scenario B should report an add/add conflict because both branches added a file at the same path. Scenario C should report a delete/modify conflict. In all three cases, the correct final content depends on the intended project result; Git cannot make that decision for you.

After every resolution, `git status` should no longer list unmerged paths. The merge should be completed and the repository should pass the relevant checks.

## Common mistakes

- **Treating conflict markers as part of the final file.** Remove every marker line and leave only the intended content.
- **Assuming HEAD means main.** HEAD means the currently checked-out side; that branch could have any name.
- **Assuming the incoming side is always better.** Both versions require review in the context of the task.
- **Deleting one side without reading it.** You may remove a necessary behaviour or sentence.
- **Staging before resolving the file.** Git needs the final content, not the unresolved markers.
- **Forgetting to stage a resolved path.** Git continues to report it as unmerged until it is updated in the index.
- **Finishing without testing.** Git can accept a logically incorrect result.
- **Aborting after unrelated local edits.** Preserve work before merging; do not assume abort can reconstruct every unsafe situation.
- **Using a force command to silence a conflict.** A conflict needs a decision, not a shortcut.

## Summary

A merge conflict occurs when Git cannot safely combine changes automatically. Git marks the affected paths and, for text conflicts, places markers around the competing versions. HEAD is the current checked-out side; the incoming version is from the branch being merged.

Resolve each path by writing the intended final content, stage the resolved files and complete the merge with `git merge --continue` or `git commit`. If you need to cancel the merge, use `git merge --abort` — ideally when you began from a clean working tree. Always verify the result with status, review and tests.

## Key terminology

| Term | Meaning |
|---|---|
| Merge conflict | A situation where Git cannot determine a safe combined result automatically. |
| Conflict marker | A line inserted in a conflicted text file to identify competing versions. |
| HEAD side | The version from the currently checked-out branch. |
| Incoming side | The version from the branch being merged into the current branch. |
| Unmerged path | A file or path for which Git still needs a conflict resolution decision. |
| Add/add conflict | Both branches add different content at the same path. |
| Delete/modify conflict | One branch deletes a path while the other modifies it. |
| `git merge --continue` | Continues and completes a merge after conflicts are resolved and staged. |
| `git merge --abort` | Cancels an in-progress merge and attempts to restore the pre-merge state. |

## Knowledge check

1. What is a merge conflict?
2. Does every edit to the same file create a conflict?
3. What does the `<<<<<<< HEAD` marker identify?
4. What does the incoming side represent?
5. Why must conflict markers be removed?
6. What command tells you which paths remain unmerged?
7. What must you do after editing a conflicted file?
8. How can you complete a resolved merge?
9. Which command aborts an in-progress merge?
10. Does a completed merge prove that the code or document is correct?

### Expected answers

1. A situation where Git cannot decide how to combine the changes automatically.
2. No. Git can often combine changes in separate areas of a file.
3. The version from the branch currently checked out.
4. The version from the branch being merged.
5. They are temporary markers, not part of the intended final content.
6. `git status`.
7. Save it and stage it with `git add path`.
8. Use `git merge --continue` or `git commit` after all conflicts are resolved and staged.
9. `git merge --abort`.
10. No. Review and run the relevant tests or checks.

## Further reading

- [Git documentation — git merge](https://git-scm.com/docs/git-merge)
- [Git User Manual — How to merge](https://git-scm.com/docs/user-manual#how-to-merge)
- [Pro Git — Basic Merge Conflicts](https://git-scm.com/book/en/v2/Git-Branching-Basic-Branching-and-Merging)
- [Git documentation — git status](https://git-scm.com/docs/git-status)
- [Git documentation — git ls-files](https://git-scm.com/docs/git-ls-files)
