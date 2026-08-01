# 単語帳アプリを GitHub Pages にデプロイする: .\deploy.ps1
node test/build.test.js; if (-not $?) { exit 1 }
node test/logic.test.js; if (-not $?) { exit 1 }
node test/data.test.js;  if (-not $?) { exit 1 }
node build.js;           if (-not $?) { exit 1 }

$blob = git hash-object -w dist/index.html
$f = Join-Path $env:TEMP "eitango-tree.txt"
[IO.File]::WriteAllText($f, "100644 blob $blob`tindex.html`n")
$tree = cmd /c "git mktree < `"$f`""
Remove-Item $f
$parent = git rev-parse -q --verify refs/heads/gh-pages
if ($parent) {
  $commit = git commit-tree $tree -p $parent -m "deploy eitango app"
} else {
  $commit = git commit-tree $tree -m "deploy eitango app"
}
git update-ref refs/heads/gh-pages $commit
git push origin gh-pages
Write-Output "deployed: https://miho-tsutsui.github.io/eitango-app/"
