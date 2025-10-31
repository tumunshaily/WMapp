import 'dotenv/config'

export const db = {
    url: process.env.MONGO_URI || "",
}
