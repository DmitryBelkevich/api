import JsonLoader from './loaders/JsonLoader.js';

class SongsDao {
  #loader = new JsonLoader();
  
  async getAll() {
    const songs = await this.#loader.load("https://dmitrybelkevich.github.io/api/" + "api/" + "songs");
    return songs;
  }
}

class SongsService {
  #songsDao = new SongsDao();

  async getIds() {
    const ids = [];
    
    const songs = await this.#songsDao.getAll();
    for (const song of songs)
      ids.push(song.id);
    
    return ids.sort((a, b) => a - b);
  }
}

function findMissing(arr) {
  const missing = [];

  const set = new Set(arr);
  const min = Math.min(...arr);
  const max = Math.max(...arr);
  
  for (let i = min; i <= max; i++)
    if (!set.has(i))
      missing.push(i);
  
  return missing;
}

async function main() {
  const songsService = new SongsService();
  const ids = await songsService.getIds();

  const missingIds = findMissing(ids);
  console.log("missing ids:", missingIds);

  console.log("min id:", Math.min(...ids));
  console.log("max id:", Math.max(...ids));
}

const app = main();
