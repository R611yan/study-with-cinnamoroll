import sys
dbg = len(sys.argv)>1 and sys.argv[1]=='dbg'
import os
HERE=os.path.dirname(os.path.abspath(__file__))
d=lambda f: open(os.path.join(HERE,f),encoding='utf8').read()
eng=d('engine.js')
if not dbg:
    import re
    eng=re.sub(r"window\.__dbg=.*?\n","",eng)
html=f'''<!DOCTYPE html>
<html lang="zh-Hant">
<head>
<meta charset="utf-8">
<title>Study with Cinnamoroll</title>
<meta name="claude:search" content="西班牙文期末複習闖關遊戲。包含 L3 到 L5 的學習區、選擇、填空、翻譯、句子重組、閱讀測驗、是非六種題型區、魔王區與錯題本，每個單字與句子都能聽發音。">
<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<link rel="apple-touch-icon" href="img/icon2.png">
<link rel="icon" href="img/icon2.png">
<meta name="apple-mobile-web-app-capable" content="yes">
<meta name="apple-mobile-web-app-title" content="西文">
<style>
{d('style.css')}
</style>
<script src="progress.js?v={int(__import__('time').time())}"></script>
</head>
<body>
<div id="app"></div>
<script>
{d('data_l3.js')}
{d('data_l4.js')}
{d('data_l5.js')}
{d('data_l12.js')}
{d('data_gen.js')}
{d('data_grammar.js')}
{d('data_qw.js')}
{d('data_qa.js')}
{d('data_memo.js')}
{d('data_dict.js')}
{d('data_weak.js')}
{d('data_exam.js')}
</script>
<script>
{eng}
</script>
</body>
</html>'''
open(os.path.join(HERE,'..','prototype','index.html'),'w',encoding='utf8').write(html)
print(len(html))
