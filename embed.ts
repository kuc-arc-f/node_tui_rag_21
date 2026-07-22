import * as lancedb from "@lancedb/lancedb";
import { readFileSync, readdirSync } from "fs";
import { v4 as uuidv4 } from "uuid";
import { CharacterTextSplitter } from "@langchain/textsplitters";
import koffi from "koffi"

const DATA_PATH = "./data";
const DB_PATH= "./mydb";
const TABLE_NAME = "document";

async function connectExample(uri: string) {
  const db = await lancedb.connect(uri);
  return db;
}

async function connectTable(table_name): bool 
{
  let ret = false;
  try{
    const db = await connectExample(DB_PATH)
    const table = await db.openTable(table_name);
    return true;
  }catch(e){
    console.log("error, connectTable")
    return ret;
  }
}
async function add_db(embedding , content) {
  const query = content;
  const uuid = crypto.randomUUID();
  console.log("id=", uuid);

  const db = await connectExample(DB_PATH)
  const b1 = await connectTable(TABLE_NAME)
  console.log("b1=", b1)
  let table = null;
  const data = [
    {
      id: uuid,
      text: query,
      vector: embedding
    },
  ];
  if(b1 === false){
    table = await db.createTable(TABLE_NAME, data, { mode: "overwrite" });
    return;
  }else{
    table = await db.openTable(TABLE_NAME);
    await table.add(data);    
  }   
}


async function Embed(content) 
{
  const chunkSizeMax = 1000; 
  const lib = koffi.load('./libsample.so');

  const textSplitter = new CharacterTextSplitter({
    chunkSize: chunkSizeMax,
    chunkOverlap: 0,
  });
  const texts = await textSplitter.splitText(content);
  //console.log("len=", texts.length)
  for (let i = 0; i < texts.length; i++) {
    try{
      let target = texts[i];
      console.log("i=", i)
      console.log(target)
      const get_embed = lib.func('char* get_embed(const char* input)');
      const resp = get_embed(target);
      const vec = JSON.parse(resp)
      console.log("len=" , vec.length);
      await add_db(vec , target);
    }catch(e){
      console.log(e)
      throw new Error('error , Embed');
    }
  }
  return;
}

const main = async function(){
  try{
    const files = readdirSync(DATA_PATH);
    for (const f of files) {
      const content = readFileSync(`${DATA_PATH}/${f}`, "utf-8");
      //console.log(content)
      await Embed(content);
    }
    return 
  }catch(e){ console.log(e) }
}
main();
