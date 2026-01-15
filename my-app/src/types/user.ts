export interface Address {
  city: string;
  pincode: string;
}

export interface User {
  id?: number;
  age: number;
  name: string;
  email: string;
  role: string;
  address: Address;
  skills: string[];
  isActive: boolean;
}
