import React from 'react'
import User from './User.jsx';
import useGetAllUsers from '../../context/useGetAllUsers';

function Users() {
    // Importing hook all users and loading
    const [allUsers, loading] = useGetAllUsers();
    return (
        <div>
            <h1 className="px-8 py-2 text-white font-semibold bg-slate-800 rounded-md">Messages</h1>
            <div className="py-2 flex-1 overflow-y-auto"
                style={{ maxHeight: "calc(84vh - 10vh)" }}>
                {/* Javascript code likho sare user fecth karke yha show ho taki */}
                {allUsers.map((user, index) => (
                    <User key={index} user={user} />
                ))}
            </div>
        </div>
    )
}

export default Users