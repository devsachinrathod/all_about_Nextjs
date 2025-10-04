import axios from "axios";

async function fetchData() {
  await new Promise((r) => setTimeout(r, 500));
  const response = await axios.get(
    "http://localhost:3000/api/user"
  );
  return response.data;
}

//async
export default async function Home() {
  const userDetails = await fetchData();
  return (
    <div className="h-screen flex items-center justify-center bg-gray-50">
      <div className="max-w-sm w-full p-6 bg-white rounded-lg shadow-md border border-gray-200">
        <h1 className="text-2xl font-bold text-gray-800 mb-4">Hi There!</h1>
        <div className="text-gray-600 space-y-2">
          <p>
            <span className="font-semibold">Email:</span> {userDetails.email}
          </p>
          <p>
            <span className="font-semibold">Name:</span> {userDetails.name}
          </p>
        </div>
      </div>
    </div>
  );
}
