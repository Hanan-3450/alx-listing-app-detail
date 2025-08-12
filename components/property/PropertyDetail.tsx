import { PropertyProps } from "../../interfaces";
import BookingSection from "./BookingSection";
import ReviewSection from "./ReviewSection";

const PropertyDetail: React.FC<{ property: PropertyProps }> = ({
  property,
}) => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-6">
      {/* Left: Details */}
      <div className="md:col-span-2">
        {/* Header */}
        <h1 className="text-4xl font-bold">{property.name}</h1>
        <div className="flex items-center space-x-2 mt-2 text-gray-600">
          <span className="text-yellow-500">{property.rating} ★</span>
          <span>
            {property.address.city}, {property.address.country}
          </span>
        </div>

        {/* Images */}
        <div className="grid grid-cols-2 gap-4 mt-4">
          <img
            src={property.image}
            alt={property.name}
            className="col-span-2 w-full h-96 object-cover rounded-lg"
          />
          {property.images?.map((img, i) => (
            <img
              key={i}
              src={img}
              alt={`Image ${i}`}
              className="w-full h-48 object-cover rounded-lg"
            />
          ))}
        </div>

        {/* Tabs / Description */}
        <div className="mt-6">
          <h2 className="text-2xl font-semibold mb-2">Description</h2>
          <p>{property.description}</p>
        </div>

        {/* Amenities */}
        <div className="mt-6">
          <h2 className="text-2xl font-semibold mb-2">
            What this place offers
          </h2>
          <ul className="flex flex-wrap gap-2">
            {property.category.map((amenity, index) => (
              <li key={index} className="bg-gray-200 px-3 py-1 rounded-full">
                {amenity}
              </li>
            ))}
          </ul>
        </div>

        {/* Reviews */}
        <ReviewSection reviews={property.reviews} />
      </div>

      {/* Right: Booking */}
      <div className="md:col-span-1">
        <BookingSection price={property.price} />
      </div>
    </div>
  );
};

export default PropertyDetail;
