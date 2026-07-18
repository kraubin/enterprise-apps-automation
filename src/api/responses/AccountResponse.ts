export interface AccountAttributes {
    type: string;
    url: string;
}

export interface AccountResponse {
    attributes: AccountAttributes;
    Id: string;
    Name: string;
    OwnerId: string;
    CreatedDate: string;
    LastModifiedDate: string;
}