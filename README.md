# node_tui_rag_21

 Version: 0.9.1

 Author  :

 date    : 2026/07/21

 update :

***

node.js C++ , RAG LanceDB + TUI OpenRouter

* OpenRouter
* node 22
* C/C++
* LLVM CLang
* embedding : Gemini-embedding-001
* make
* Linux

***
### Image

* RAG APP

![img1](/images/node_tui_rag_21.png)


***
### related

https://openrouter.ai/

https://lancedb.com/

***
### setup

* LIB add
```
sudo apt install uuid-dev
sudo apt install nlohmann-json3-dev
sudo apt install libcurl4-openssl-dev
```
***
* .env

```
OPENROUTER_API_KEY=
OPENROUTER_MODEL=deepseek/deepseek-v4-flash
GEMINI_API_KEY=
```
***
* C++ build
```
make all
```

* npm add
```
npm i
```
***
* init: DB add
```
npx tsx init
```

***
* embed
```
npx tsx embed
```
***
* TUI start

```
npm run start
```

***
### blog

https://zenn.dev/knaka0209/scraps/49bf48e9ef62e1

