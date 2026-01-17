export interface Warrant {
    symbol: string;
    stock: string;
    type: 'Alım' | 'Satım';
    expiry: string;
    strikePrice: string;
    price: string;
    leverage?: string;
    issuer: string;
}

export interface SearchParams {
    stock: string;
    direction: 'Alım' | 'Satım';
    date: string;
}
