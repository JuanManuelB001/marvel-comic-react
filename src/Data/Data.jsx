
import {urlData} from "../config/constants.js";
export function Data(path) {
  return fetch(urlData + path).then((result) => result.json());
}
