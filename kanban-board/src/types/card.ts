export type Status = "PENDING" | "IN_PROGRESS" | "COMPLETED";

export type Card = {
    id:string
    title:string
    description:string
    status: Status
    createdAt:string 
}