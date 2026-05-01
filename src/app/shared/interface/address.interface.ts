export interface Address {
    addressLine: string;
    addressLine2?: string;
    zipCode?: string;
    city: string;
    note: string;
    latitude: number;
    longitude: number;

    state?: State;
}

export interface State {
    stateId: string;
    code: string;
    name: string;
}