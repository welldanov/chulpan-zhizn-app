import { serverInstance } from '@/api';

export class SearchService {
  static async getSearch(query: string) {
    return await serverInstance.get(`search/${query}`);
  }

  static async getAllSearchData() {
    return await serverInstance.get(`search/getAll`);
  }
}
