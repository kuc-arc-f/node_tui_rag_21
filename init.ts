import * as lancedb from "@lancedb/lancedb";

const DB_PATH= "./mydb";
const TABLE_NAME = "document";

async function connectExample(uri: string) {
  const db = await lancedb.connect(uri);
  return db;
}

const main = async function(){
  try{
    const db = await connectExample(DB_PATH)
  }catch(e){ console.log(e) }
}
main();
