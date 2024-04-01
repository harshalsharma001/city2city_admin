import React, { useEffect, useState } from "react";
import { MapContainer, TileLayer, Popup, Polyline } from "react-leaflet";
import L from "leaflet";
import "leaflet/dist/leaflet.css";
import { useSelector } from "react-redux";
import { GoogleMap, DirectionsRenderer } from "@react-google-maps/api";

function MapView({ jobData }) {
  // const { first } = useSelector((state) => state.createJob.createJobData);
  const placeApiKey = process.env.REACT_APP_GOOGLE_PLACE_API_KEY;
  const [directionsResponse, setDirectionsResponse] = useState(null);
  const locations = [];

  useEffect(() => {
    calculateRoute();
  }, [jobData]);

  // Add source location to the locations array
  // locations.push({
  //   id: "source",
  //   name: first.sourceLocation,
  //   coordinates: [first.source_latitude, first.source_longitude],
  // });

  locations.push({
    id: "source",
    name: jobData.source_location,
    coordinates: [jobData.source_latitude, jobData.source_longitude],
  });

  // Add stops if available
  if (jobData.stops && jobData.stops.length > 0) {
    jobData.stops.forEach((stop, index) => {
      locations.push({
        id: `stop_${index + 1}`,
        name: stop.location,
        coordinates: [stop.latitude, stop.longitude],
      });
    });
  }

  // Add destination location to the locations array
  // locations.push({
  //   id: "destination",
  //   name: first.destinationLocation,
  //   coordinates: [first.destination_latitude, first.destination_longitude],
  // });
  locations.push({
    id: "destination",
    name: jobData.destination_location,
    coordinates: [jobData.destination_latitude, jobData.destination_longitude],
  });
  // const position = [first.source_latitude, first.source_longitude];
  const center = {
    lat: jobData.source_latitude,
    lng: jobData.source_longitude,
  };
  //   fetchTimeToDestination();
  // }, []);

  // const fetchTimeToDestination = () => {
  //   // const waypoints = first.stops.map((stop) => ({
  //   //   location: new window.google.maps.LatLng(stop[0], stop[1]),
  //   //   stopover: true,
  //   // }));
  //   const origin = new window.google.maps.LatLng(
  //     first.source_latitude,
  //     first.source_longitude
  //   );
  //   const destination = new window.google.maps.LatLng(
  //     first.destination_latitude,
  //     first.destination_longitude
  //   );
  //   const directionsService = new window.google.maps.DistanceMatrixService();

  //   directionsService.route(
  //     {
  //       origin,
  //       destination,
  //       // waypoints,
  //       travelMode: "DRIVING",
  //     },
  //     (response, status) => {
  //       if (status === "OK") {
  //         const route = response.routes[0];
  //         const timeInSeconds = route.legs.reduce(
  //           (acc, leg) => acc + leg.duration.value,
  //           0
  //         );
  //         const hours = Math.floor(timeInSeconds / 3600);
  //         const minutes = Math.floor((timeInSeconds % 3600) / 60);
  //         const formattedTime = `${hours} hours ${minutes} minutes`;
  //         // setTimeToDestination(formattedTime);
  //       } else {
  //         console.error("Error fetching time:", status);
  //       }
  //     }
  //   );
  // };

  // const customMarkerIcon = L.icon({
  //   iconUrl: "https://cdn-icons-png.flaticon.com/128/149/149060.png",
  //   iconSize: [30, 30],
  // });
  async function calculateRoute() {
    const directionsService = new window.google.maps.DirectionsService();
    const stopss =
      jobData &&
      jobData.stops &&
      jobData.stops.length > 0 &&
      jobData.stops.map((stop) => ({
        location: { lat: stop.latitude, lng: stop.longitude },
        stopover: true, // Make sure to specify stopover as true for each stop
      }));
    const results = await directionsService.route({
      destination: {
        lat: jobData.destination_latitude,
        lng: jobData.destination_longitude,
      },
      origin: {
        lat: jobData.source_latitude,
        lng: jobData.source_longitude,
      },
      waypoints: stopss, // Add waypoints here
      travelMode: window.google.maps.TravelMode.DRIVING,
    });
    console.log(results, "ooprrrrr");
    setDirectionsResponse(results && results);
    console.log(results.routes[0].legs[0].distance.text);
    console.log(results.routes[0].legs[0].duration.text);

    const distance = results.routes[0].legs.reduce(
      (total, leg) => total + leg.distance.value,
      0
    );
    const duration = results.routes[0].legs.reduce(
      (total, leg) => total + leg.duration.value,
      0
    );

    console.log(`Total distance: ${distance / 1000} meters`);
    console.log(`Total duration: ${duration / 60} seconds`);
  }

  const renderGoogleMap = () => {
    return (
      <GoogleMap
        center={center}
        zoom={15}
        mapContainerStyle={{ height: "250px", width: "100%" }}
      >
        <DirectionsRenderer
          directions={directionsResponse && directionsResponse}
        />
      </GoogleMap>
    );
  };
  // const RenderGoogleMapS = ({ abc }) => {
  //   useEffect(() => {
  //     console.log("abc", abc);
  //   });
  //   return (
  //     <GoogleMap
  //       center={center}
  //       zoom={15}
  //       mapContainerStyle={{ height: "250px", width: "100%" }}
  //     >
  //       <DirectionsRenderer directions={abc} />
  //     </GoogleMap>
  //   );
  // };

  return <>{renderGoogleMap()}</>;
}

export default MapView;
