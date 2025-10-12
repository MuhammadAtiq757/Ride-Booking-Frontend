// src/redux/features/rider/rider.api.ts

import { baseApi } from "../../baseApi";

export const riderApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    requestRide: builder.mutation({
      query: (rideData) => ({
        url: "/rides/request",
        method: "POST",
        body: rideData,
      }),
    }),
  }),
});

export const { useRequestRideMutation } = riderApi;
