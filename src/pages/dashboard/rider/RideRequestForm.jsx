// src/pages/RideRequestForm.jsx
import { useForm } from "react-hook-form";
import { toast } from "react-toastify";
import { useRequestRideMutation } from "../../../redux/features/auth/rider.api";
import { useUser } from "../../../providers/UserProvider";
import { HiLocationMarker } from "react-icons/hi";

const RideRequestForm = () => {
  const { register, handleSubmit, reset } = useForm();
  const [requestRide, { isLoading }] = useRequestRideMutation();
  const { user } = useUser();

  const onSubmit = async (data) => {
    try {
      const rideData = {
        rider: user?.user?._id,
        pickup: {
          address: data.pickupAddress,
          coordinates: {
            lat: parseFloat(data.pickupLat),
            lng: parseFloat(data.pickupLng),
          },
        },
        destination: {
          address: data.destinationAddress,
          coordinates: {
            lat: parseFloat(data.destinationLat),
            lng: parseFloat(data.destinationLng),
          },
        },
      };

      const response = await requestRide(rideData).unwrap();
      console.log(response)
      toast.success("Ride request sent successfully!");
      reset();
    } catch (error) {
      toast.error(error?.data?.message || "Ride request failed!");
    }
  };

  return (
    <div className="flex justify-center items-center min-h-screen bg-gradient-to-tr from-blue-100 to-blue-50 ">
      <div className="bg-white rounded-3xl shadow-2xl w-full max-w-lg p-8">
        <h2 className="text-3xl font-bold text-center text-blue-600 mb-6 bg-gradient-to-r from-blue-500 to-indigo-500 text-transparent bg-clip-text">
          Request a Ride
        </h2>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
          {/* Pickup Section */}
          <div className="bg-blue-50 p-4 rounded-xl shadow-inner">
            <div className="flex items-center gap-2 mb-2">
              <HiLocationMarker className="text-blue-500 w-6 h-6" />
              <h3 className="font-semibold text-blue-700">Pickup Location</h3>
            </div>
            <input
              {...register("pickupAddress", { required: true })}
              className="w-full border border-blue-200 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
              placeholder="Enter pickup address"
            />
            <div className="grid grid-cols-2 gap-3 mt-2">
              <input
                type="number"
                step="any"
                {...register("pickupLat", { required: true })}
                className="border border-blue-200 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
                placeholder="Latitude"
              />
              <input
                type="number"
                step="any"
                {...register("pickupLng", { required: true })}
                className="border border-blue-200 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
                placeholder="Longitude"
              />
            </div>
          </div>

          {/* Destination Section */}
          <div className="bg-purple-50 p-4 rounded-xl shadow-inner">
            <div className="flex items-center gap-2 mb-2">
              <HiLocationMarker className="text-purple-500 w-6 h-6" />
              <h3 className="font-semibold text-purple-700">Destination</h3>
            </div>
            <input
              {...register("destinationAddress", { required: true })}
              className="w-full border border-purple-200 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-purple-400"
              placeholder="Enter destination address"
            />
            <div className="grid grid-cols-2 gap-3 mt-2">
              <input
                type="number"
                step="any"
                {...register("destinationLat", { required: true })}
                className="border border-purple-200 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-purple-400"
                placeholder="Latitude"
              />
              <input
                type="number"
                step="any"
                {...register("destinationLng", { required: true })}
                className="border border-purple-200 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-purple-400"
                placeholder="Longitude"
              />
            </div>
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            disabled={isLoading}
            className="w-full bg-gradient-to-r from-blue-500 to-indigo-600 text-white py-3 rounded-xl text-lg font-semibold hover:from-indigo-600 hover:to-blue-500 transition-all shadow-lg disabled:opacity-50"
          >
            {isLoading ? "Requesting..." : "Request Ride"}
          </button>
        </form>
      </div>
    </div>
  );
};

export default RideRequestForm;
