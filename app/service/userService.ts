import { users } from '../DB/dummyDB'

export function addUser(name: string, email: string){
    const newUser = {
        id: users.length + 1,
        name,
        email
    }

    users.push(newUser)
}


export function getUsers(){
    return users
}

export function getUserById(id: number){
    
    for (let user of users){
        if (user.id === id){
            return user
        }
    }

    return null
}

export function updateUser(id: number, name: string, email: string){
    for (let user of users){
        if (user.id === id){
            user.name = name
            user.email = email
            return user
        }
    }

    return null
}


export function deleteUser(id: number){
    
    for (let user of users){
        if (user.id === id){
            users.splice(id - 1, 1)
            return users
        }
    }
    return null
}


