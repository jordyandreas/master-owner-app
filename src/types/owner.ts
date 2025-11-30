// src/types/owner.ts
export type Cat = {
  id: string;
  name: string;
  age?: number;
};

export type Owner = {
  id: string;
  name: string;
  phone?: string;
  cats?: Cat[];
};
