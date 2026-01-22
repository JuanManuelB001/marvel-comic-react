const urlData = `https://marvel.emreparker.com/v1`;
export function Data(path) {
  return fetch(urlData + path).then((result) => result.json());
}
