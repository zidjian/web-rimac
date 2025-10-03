export interface iPlanResponse {
    list: iPlans[];
}

export interface iPlans {
    name:        string;
    price:       number;
    description: string[];
    age:         number;
}
