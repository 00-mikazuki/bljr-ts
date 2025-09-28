export enum CustomerType {
  REGULAR = 'REGULAR',
  GOLD = 'GOLD',
  PLATINUM = 'PLATINUM'
}

// export enum CustomerType {
//   REGULAR = 0,
//   GOLD = 1,
//   PLATINUM = 2
// }

export type Customer = {
  id: number,
  name: string,
  type: CustomerType
}