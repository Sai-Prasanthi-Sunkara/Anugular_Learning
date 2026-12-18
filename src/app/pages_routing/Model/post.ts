export interface Post {
                 userId: number,
                 id: number,
                 title: string,
                 body: string
                 }
// structure of the post object is defined in the interface above. It has four properties: userId, id, title, and body. Each property has a specific type associated with it. The userId and id are of type number, while title and body are of type string. This interface can be used to ensure that any object representing a post adheres to this structure, providing type safety and better code maintainability.