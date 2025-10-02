
export interface TeamMember {
  id: string;
  name: string;
  titleId: string;
  bioId: string;
  image: string;
}

export interface Product {
  id: string;
  nameId: string;
  descriptionId: string;
  price: number;
  image: string;
}

export interface CartItem extends Product {
  quantity: number;
}
