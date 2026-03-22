import { useEffect, useState } from "react"
import axios from "axios"
import { motion } from "framer-motion"

import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Avatar, AvatarImage } from "@/components/ui/avatar"

import { Pencil, CheckCircle } from "lucide-react"

export default function Profile() {

    const [user, setUser] = useState(null)
    const [editField, setEditField] = useState(null)
    const [form, setForm] = useState({})
    const [file, setFile] = useState(null)

    //  get profile
    useEffect(() => {
        axios.get(
            "http://localhost:5000/api/users/me",
            { withCredentials: true }
        )
            .then(res => setUser(res.data))
            .catch(err => console.log(err))
    }, [])

    const startEdit = (key, value) => {
        setEditField(key)
        setForm({ ...form, [key]: value })
    }

    const handleChange = (e) => {
        setForm({
            ...form,
            [editField]: e.target.value
        })
    }

    //  save profile (text + image)
    const saveProfile = async () => {
        try {
            let res

            const data = new FormData()

            // add normal fields
            Object.keys(form).forEach(k => {
                data.append(k, form[k])
            })

            // add file if exists
            if (file) {
                data.append("profilePicture", file)
            }

            res = await axios.put(
                "http://localhost:5000/api/users/me",
                data,
                {
                    withCredentials: true,
                    headers: {
                        "Content-Type": "multipart/form-data"
                    }
                }
            )

            setUser(res.data)
            setEditField(null)
            setFile(null)
            setForm({})

        } catch (err) {
            console.log(err)
        }
    }

const logout = async () => {
  await axios.post(
    "http://localhost:5000/api/users/logout",
    {},
    { withCredentials: true }
  );

  window.location.href = "/login";
};

    if (!user)
        return (
            <div className="h-screen flex items-center justify-center">
                Loading...
            </div>
        )

    return (
        <div className="min-h-screen bg-gradient-to-br from-orange-50 via-amber-50 to-red-100">

            <div className="h-44 bg-gradient-to-r from-orange-400 via-red-400 to-amber-400" />

            <div className="flex justify-center -mt-20">
                <motion.div
                    initial={{ opacity: 0, y: 40 }}
                    animate={{ opacity: 1, y: 0 }}
                >
                    <Card className="w-[560px] rounded-3xl shadow-2xl pt-24 border bg-white">
                        <CardContent className="p-8">

                            {/* avatar */}
                            <div className="flex flex-col items-center relative">
                                <Avatar className="w-32 h-32 ring-4 ring-white shadow-lg -mt-24">
                                    <AvatarImage
                                        src={
                                            user.profilePicture
                                                ? `http://localhost:5000/${user.profilePicture}`
                                                : "https://i.pravatar.cc/200"
                                        }
                                    />
                                </Avatar>

                                <input
                                    type="file"
                                    hidden
                                    id="picInput"
                                    onChange={(e) => setFile(e.target.files[0])}
                                />

                                <button
                                    onClick={() =>
                                        document.getElementById("picInput").click()
                                    }
                                    className="absolute top-2 right-[42%] bg-white p-2 rounded-full shadow"
                                >
                                    <Pencil size={16} />
                                </button>
                            </div>

                            {/* fields */}
                            <div className="mt-8 space-y-5">

                                <Field
                                    label="Name"
                                    name="name"
                                    value={user.name}
                                    editable
                                    editField={editField}
                                    startEdit={startEdit}
                                    handleChange={handleChange}
                                    form={form}
                                />

                                <Field
                                    label="Email"
                                    name="email"
                                    value={user.email}
                                    editable
                                    editField={editField}
                                    startEdit={startEdit}
                                    handleChange={handleChange}
                                    form={form}
                                />

                                <Field
                                    label="Bio"
                                    name="bio"
                                    value={user.bio || "No bio"}
                                    editable
                                    editField={editField}
                                    startEdit={startEdit}
                                    handleChange={handleChange}
                                    form={form}
                                />

                                {/* verified */}
                                <div className="flex justify-between">
                                    <p className="font-bold">Email Verified</p>
                                    <div className="flex gap-2">
                                        {user.isVerified && (
                                            <span className="bg-green-500 text-white px-2 py-1 rounded-full">
                                                <CheckCircle size={16} />
                                            </span>
                                        )}
                                        {user.isVerified ? "Yes" : "No"}
                                    </div>
                                </div>

                                {/* joined */}
                                <div className="flex justify-between">
                                    <p className="font-bold">Joined</p>
                                    <span>
                                        {new Date(user.createdAt).toDateString()}
                                    </span>
                                </div>
                            </div>

                            {/* buttons */}
                            <div className="grid grid-cols-2 gap-3 mt-8">
                                <Button
                                    onClick={saveProfile}
                                    variant="default"
                                    className="bg-gradient-to-r from-green-500 to-green-600 hover:from-green-600 hover:to-green-700"
                                >
                                    Save
                                </Button>

                                <Button
                                    onClick={logout}
                                    variant="default"
                                    className="bg-gradient-to-r from-green-500 to-green-600 hover:from-green-600 hover:to-green-700"
                                >
                                    Logout
                                </Button>
                            </div>

                        </CardContent>
                    </Card>
                </motion.div>
            </div>
        </div>
    )
}

// Field component
function Field({ label, value, editable, name, editField, startEdit, handleChange, form }) {
    const isEdit = editField === name
    return (
        <div className="flex justify-between items-center">
            <p className="font-bold">{label}</p>
            <div className="flex items-center gap-2">
                {isEdit ? (
                    <input
                        value={form[name] || ""}
                        onChange={handleChange}
                        className="border-b outline-none"
                        autoFocus
                    />
                ) : (
                    <span>{value}</span>
                )}
                {editable && !isEdit && (
                    <Pencil
                        size={16}
                        className="cursor-pointer"
                        onClick={() => startEdit(name, value)}
                    />
                )}
            </div>
        </div>
    )
}