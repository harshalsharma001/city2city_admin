import React, { useEffect, useRef, useState } from "react";
import "leaflet/dist/leaflet.css";
import { GoogleMap, DirectionsRenderer, Marker } from "@react-google-maps/api";
import { STATUS_CODES } from "../../Utils/StatusCode";
import SwiftVanApi from "../../helpers/Api";
import { useSelector } from "react-redux";
import OnTheWayIconActiveImg from "../../Assests/Images/On_the_way_Active_Icon.svg";

function MapView({ jobData }) {
  const [directionsResponse, setDirectionsResponse] = useState(null);
  const [driverLocation, setDriverLocation] = useState(null);
  const intervalRef = useRef(null);
  const { userToken } = useSelector((state) => state.user);

  const locations = [];

  // useEffect(() => {
  //   if (jobData) {
  //     simulateDriverLocation(); // Start simulation
  //   }

  //   return () => {
  //     clearInterval(intervalRef.current); // Cleanup interval on unmount
  //   };
  // }, [jobData]);

  const simulateDriverLocation = () => {
    let lat = jobData.source_latitude;
    let lng = jobData.source_longitude;

    setDriverLocation({ lat, lng });

    intervalRef.current = setInterval(() => {
      // Simulate driver moving northeast slightly
      lat += 0.0002;
      lng += 0.0002;
      setDriverLocation({ lat, lng });
      getDriverLocation(); // Call to get driver location

      // For real implementation, call API here to get driver location
      // fetch("/api/driver-location").then(...)
    }, 500);
  };

  const getDriverLocation = () => {
    let res = SwiftVanApi.fetchDriverLocation(userToken, jobData.driver_id);
    res.then((data) => {
      // const msg = data && data.data && data.data.message;
      // const ResponseCode = STATUS_MSG[data && data.data && data.data.code];
      if (data && data.code === STATUS_CODES.SUCCESS) {
        const { latitude, longitude } = res.data;
        // setDriverLocation({ lat: latitude, lng: longitude });
      }
    });
  };

  useEffect(() => {
    jobData && calculateRoute();
  }, [jobData]);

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

    setDirectionsResponse(results && results);

    const distance = results.routes[0].legs.reduce(
      (total, leg) => total + leg.distance.value,
      0
    );
    const duration = results.routes[0].legs.reduce(
      (total, leg) => total + leg.duration.value,
      0
    );
  }

  const renderGoogleMap = () => {
    return (
      <GoogleMap
        // center={center}
        zoom={15}
        mapContainerStyle={{ height: "250px", width: "100%" }}
      >
        <DirectionsRenderer
          directions={directionsResponse && directionsResponse}
        />
        {driverLocation && (
          <Marker
            position={driverLocation}
            // label="Driver"
            icon={{
              url: OnTheWayIconActiveImg, // Place this in your public folder
              scaledSize: new window.google.maps.Size(40, 40), // Size the icon
            }}
          />
        )}
      </GoogleMap>
    );
  };

  return <>{renderGoogleMap()}</>;
}

export default MapView;
