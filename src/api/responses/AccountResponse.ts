export interface AccountAttributes {
    type: string;
    url: string;
}

export interface AccountResponse {
    Id: string;
    Name: string;
    Phone?: string;
    Website?: string;
    Description?: string;
    OwnerId: string;
    CreatedDate: string;
}