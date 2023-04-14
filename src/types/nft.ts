/* eslint-disable no-unused-vars  */

export enum NftType {
  HellCat = "HellCat",
  HellHound = "HellHound",
}

export type NftData = {
  id: number
  type: NftType
  name: string
  token_id: string
  image: string
}
