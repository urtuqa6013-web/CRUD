import { useEffect, useState } from "react";
import axios from "axios";
import { toast } from "react-toastify";

function DisplayUsers() {
  const [users, setUsers] = useState([]);
  // console.log(users)

  const handleDelete = async (userId) => {
    try {
      const result = await axios.delete(
        `http://localhost:8000/users/delete/${userId}`,
      );
      // console.log(result);
      toast.success(result.data.message, { autoClose: 1500 });
      getAllUsers();
    } catch (error) {
      console.log(`handleDelete function Error: ${error}`);
    }
  };

  const getAllUsers = async () => {
    try {
      const result = await axios.get("http://localhost:8000/users/all");
      // console.log(result)
      setUsers(result?.data?.users);
    } catch (error) {
      console.log(`getAllUsers function Error: ${error}`);
    }
  };

  useEffect(function () {
    getAllUsers();
  }, []);

  return (
    <>
      <h1 className="text-center py-4 ">Registered Users</h1>
      <table className="table table-bordered table-striped table-hover">
        <thead className="table-dark">
          <tr>
            <th scope="col">#</th>
            <th scope="col">Name</th>
            <th scope="col">Email</th>
            <th scope="col">Password</th>
            <th scope="col">Action</th>
          </tr>
        </thead>
        <tbody>
          {users.length === 0 ? (
            <tr>
              <td colSpan={5} className="text-center fs-4 text-danger">
                user not found in data base
              </td>
            </tr>
          ) : (
            users.map(function (user, index) {
              // console.log(users);
              return (
                <>
                  <tr key={user._id}>
                    <th scope="row">{index + 1}</th>
                    <td>{user.name}</td>
                    <td>{user.email}</td>
                    <td>{user.password}</td>
                    <td>
                      <button className="btn btn-secondary me-2">Edit</button>
                      <button
                        className="btn btn-danger"
                        onClick={() => {
                          handleDelete(user._id);
                          console.log(user._id);
                        }}
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                </>
              );
            })
          )}
        </tbody>
      </table>
    </>
  );
}

export default DisplayUsers;
