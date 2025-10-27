import React from "react";
import { Property } from "../types";
import { formatPrice, formatArea } from "../utils/format";

interface ListingCardProps {
    property: Property;
}

const ListingCard: React.FC<ListingCardProps> = ({ property }) => {
    return (
        <div className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-xl transition-shadow duration-300">
            {/* Image */}
            <div className="relative h-48 bg-gray-200">
                <img
                    src={
                        property.image_url ||
                        "https://via.placeholder.com/400x300"
                    }
                    alt={property.address}
                    className="w-full h-full object-cover"
                    onError={(e) => {
                        (e.target as HTMLImageElement).src =
                            "https://via.placeholder.com/400x300?text=No+Image";
                    }}
                />
                {/* Verified Badge */}
                {property.verified && (
                    <div className="absolute top-3 right-3 bg-green-500 text-white text-xs font-semibold px-2 py-1 rounded-full flex items-center shadow-md">
                        <svg
                            className="w-3 h-3 mr-1"
                            fill="currentColor"
                            viewBox="0 0 20 20"
                        >
                            <path
                                fillRule="evenodd"
                                d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                                clipRule="evenodd"
                            />
                        </svg>
                        Xác thực
                    </div>
                )}
                {/* Land Type Badge */}
                <div className="absolute top-3 left-3 bg-blue-600 text-white text-xs font-semibold px-3 py-1 rounded-full shadow-md">
                    {property.land_type.name}
                </div>
            </div>

            {/* Content */}
            <div className="p-4">
                {/* Price */}
                <div className="flex items-baseline justify-between mb-2">
                    <h3 className="text-2xl font-bold text-red-600">
                        {formatPrice(property.asking_price)}
                    </h3>
                    <span className="text-sm text-gray-500">
                        {property.price_per_sqm_display}
                    </span>
                </div>

                {/* Address */}
                <p className="text-gray-700 font-medium mb-3 line-clamp-2 h-12">
                    {property.address}
                </p>

                {/* Details */}
                <div className="flex items-center justify-between text-sm text-gray-600 mb-3">
                    <div className="flex items-center">
                        <svg
                            className="w-4 h-4 mr-1"
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                        >
                            <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth={2}
                                d="M4 8V4m0 0h4M4 4l5 5m11-1V4m0 0h-4m4 0l-5 5M4 16v4m0 0h4m-4 0l5-5m11 5l-5-5m5 5v-4m0 4h-4"
                            />
                        </svg>
                        <span className="font-medium">
                            {formatArea(property.land_area)}
                        </span>
                    </div>
                    {property.facade_length && (
                        <div className="flex items-center">
                            <svg
                                className="w-4 h-4 mr-1"
                                fill="none"
                                stroke="currentColor"
                                viewBox="0 0 24 24"
                            >
                                <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    strokeWidth={2}
                                    d="M7 21h10a2 2 0 002-2V9.414a1 1 0 00-.293-.707l-5.414-5.414A1 1 0 0012.586 3H7a2 2 0 00-2 2v14a2 2 0 002 2z"
                                />
                            </svg>
                            <span>MT: {property.facade_length}m</span>
                        </div>
                    )}
                </div>

                {/* Status */}
                <div className="flex items-center justify-between pt-3 border-t border-gray-200">
                    <span className="inline-flex items-center text-xs text-gray-600">
                        <svg
                            className="w-4 h-4 mr-1"
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                        >
                            <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth={2}
                                d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
                            />
                        </svg>
                        {new Date(property.created_at).toLocaleDateString(
                            "vi-VN"
                        )}
                    </span>
                    <span
                        className={`text-xs font-semibold px-2 py-1 rounded ${
                            property.is_active
                                ? "bg-green-100 text-green-800"
                                : "bg-gray-100 text-gray-800"
                        }`}
                    >
                        {property.property_status.name}
                    </span>
                </div>

                {/* Action Button */}
                <button className="mt-4 w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 px-4 rounded-lg transition duration-200">
                    Xem chi tiết
                </button>
            </div>
        </div>
    );
};

export default ListingCard;
