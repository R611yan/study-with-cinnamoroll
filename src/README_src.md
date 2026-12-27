# src：遊戲原始碼

`prototype/index.html` 是由這個資料夾的檔案組出來的，改內容請改這裡，再重新組一次：

```
python3 src/build.py
```

- `data_*.js`：題目和講義內容（L1–L5、文法、問答、字典、記法）
- `data_weak.js`：我的弱點的 15 個類別
- `data_exam.js`：老師說必考的小段、三種考題（動詞變化、寫出相對的字、個人資料）、閱讀短文
- `engine.js`：遊戲主程式（出題、判對、錯題本、進度）
- `style.css`：畫面樣式
- `build.py`：把上面的檔案合成 `prototype/index.html`
