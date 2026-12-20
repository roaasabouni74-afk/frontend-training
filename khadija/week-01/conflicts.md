# Git Conflicts, Rebase, Stash & Squash Notes

## Merge vs Rebase

- **Merge:** يدمج الفروع ويحافظ على تاريخ الدمج كما هو (مناسب لدمج الميزات أو PRs في `main`).
- **Rebase:** يعيد ترتيب الـ commits فوق آخر تحديث لـ `main` لتاريخ أنظف وخطي، لكنه يغيّر الـ commit hashes.

## Resolving Conflicts

- راجعنا التعارضات يدوياً، أزلنا علامات التعارض، حفظنا الملف، ثم أكملنا عبر `git add` و`git rebase --continue`.

## Stash & Squash

- **Stash:** لحفظ التعديلات المؤقتة (`git stash`) والتبديل بين الفروع ثم استعادتها (`git stash pop`).
- **Squash:** لدمج عدة commits متتالية في commit واحد عبر `git rebase -i`.

## Why `--force-with-lease` over `--force`

- `--force-with-lease` يمنع الكتابة فوق commits رفعها عضو آخر على الفرع البعيد دون علمك، بينما `--force` يمسحها مباشرة.
