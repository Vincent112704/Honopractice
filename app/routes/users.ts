import { Hono } from 'hono'
import { z } from 'zod'
import { addUser, getUsers, updateUser, deleteUser} from '../service/userService'
import { users } from '../DB/dummyDB'

const UserSchema = z.object({
  name: z.string(),
  email: z.string()
})

const user = new Hono()


user.get('/getAll', (c) => {
    const users = getUsers()
    return c.json(users)
})

user.delete('/delete/:id', (c) => {
    const id = Number(c.req.param('id'))
    const deletedUsers = deleteUser(id)
    console.log("Deleted user: ", users)
    return c.json(deletedUsers)
})

user.post('/add',async (c) => {
    const body = await c.req.json()
    console.log("Body: ", body)
    const { name, email } = UserSchema.parse(body)
    addUser(name, email)
    console.log("User added: ", users)
    return c.json({ message: 'User added successfully' })
})

user.patch('/update/:id', async (c) => {
    const id = Number(c.req.param('id'))
    const body = await c.req.json()
    const { name, email } = UserSchema.parse(body)
    const updatedUser = updateUser(id, name, email)
    console.log("Updated user: ", users)
    return c.json(updatedUser)
})
export default user