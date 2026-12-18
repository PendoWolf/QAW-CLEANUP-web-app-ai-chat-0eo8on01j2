import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { tripsApi, type NewTrip, type Trip } from "../api/trips";
import { TripForm } from "../components/TripForm";
import { trackEvent } from "../analytics/pendo";

/** Edits an existing trip's destination, dates and travelers, then goes back to the trip list. */
export function EditTripPage() {
  const { tripId = "" } = useParams();
  const navigate = useNavigate();
  const [trip, setTrip] = useState<Trip | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    tripsApi
      .get(tripId)
      .then(setTrip)
      .catch((e: Error) => setError(e.message));
  }, [tripId]);

  const saveTrip = async (changes: NewTrip) => {
    try {
      setError(null);
      const updated = await tripsApi.update(tripId, changes);
      // The API saved the changes to the trip.
      trackEvent("Trip updated", {
        trip_id: updated.id,
        travelers: updated.travelers,
        destination_changed: trip ? trip.destination !== updated.destination : false,
        dates_changed: trip ? trip.startDate !== updated.startDate || trip.endDate !== updated.endDate : false,
        travelers_changed: trip ? trip.travelers !== updated.travelers : false,
      });
      navigate("/trips");
    } catch (e) {
      setError((e as Error).message);
    }
  };

  if (error && !trip) {
    return (
      <p className="error">
        {error} <Link to="/trips">Back to your trips</Link>
      </p>
    );
  }
  if (!trip) {
    return <p>Loading trip…</p>;
  }
  return (
    <>
      <TripForm
        heading={`Edit ${trip.destination}`}
        submitLabel="Save changes"
        initialTrip={trip}
        onSubmit={saveTrip}
      />
      {error && <p className="error">{error}</p>}
    </>
  );
}
