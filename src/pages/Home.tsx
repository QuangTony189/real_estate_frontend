import React, { useState, useMemo, useEffect } from "react";
import { useAuth } from "../context/AuthContext";
import { useNavigate } from "@tanstack/react-router";
import { Property, Filters } from "../types";
import { mockProperties } from "../mocks/data";
import FiltersPanel from "../components/FiltersPanel";
import ListingCard from "../components/ListingCard";
import Pagination from "../components/Pagination";
// import axios from "axios";

const ITEMS_PER_PAGE = 10;

const Home: React.FC = () => {
    const { logout } = useAuth();
    const navigate = useNavigate();
    const [currentPage, setCurrentPage] = useState(1);
    const [filters, setFilters] = useState<Filters>({
        verified: false,
        landType: null,
        priceMin: null,
        priceMax: null,
        areaMin: null,
        areaMax: null,
        searchQuery: "",
    });

    // Mock data - replace with real API call
    const [properties] = useState<Property[]>(mockProperties);

    // Uncomment to use real API
    // useEffect(() => {
    //     const fetchProperties = async () => {
    //         try {
    //             const response = await axios.get('/api/api/properties/');
    //             setProperties(response.data.results);
    //         } catch (error) {
    //             console.error('Error fetching properties:', error);
    //         }
    //     };
    //     fetchProperties();
    // }, []);

    const handleLogout = () => {
        logout();
        navigate({ to: "/login" });
    };

    // Filter properties based on active filters
    const filteredProperties = useMemo(() => {
        return properties.filter((property) => {
            // Verified filter
            if (filters.verified && !property.verified) {
                return false;
            }

            // Land type filter
            if (
                filters.landType !== null &&
                property.land_type.id !== filters.landType
            ) {
                return false;
            }

            // Price filter
            const price = property.asking_price || 0;
            if (filters.priceMin !== null && price < filters.priceMin) {
                return false;
            }
            if (filters.priceMax !== null && price > filters.priceMax) {
                return false;
            }

            // Area filter
            const area = parseFloat(property.land_area);
            if (filters.areaMin !== null && area < filters.areaMin) {
                return false;
            }
            if (filters.areaMax !== null && area > filters.areaMax) {
                return false;
            }

            // Search query filter
            if (filters.searchQuery) {
                const query = filters.searchQuery.toLowerCase();
                return property.address.toLowerCase().includes(query);
            }

            return true;
        });
    }, [properties, filters]);

    // Pagination
    const totalPages = Math.ceil(filteredProperties.length / ITEMS_PER_PAGE);
    const paginatedProperties = useMemo(() => {
        const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;
        const endIndex = startIndex + ITEMS_PER_PAGE;
        return filteredProperties.slice(startIndex, endIndex);
    }, [filteredProperties, currentPage]);

    // Reset to page 1 when filters change
    useEffect(() => {
        setCurrentPage(1);
    }, [filters]);

    return (
        <div className="min-h-screen bg-gray-50">
            {/* Header with Filters */}
            <div className="bg-white shadow-sm sticky top-0 z-50">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex justify-between items-center border-b border-gray-200">
                    <div>
                        <h1 className="text-2xl font-bold text-gray-900">
                            Bất động sản
                        </h1>
                        <p className="text-sm text-gray-600 mt-1">
                            Tìm thấy{" "}
                            <span className="font-semibold text-blue-600">
                                {filteredProperties.length}
                            </span>{" "}
                            kết quả
                        </p>
                    </div>
                    <button
                        onClick={handleLogout}
                        className="bg-red-500 hover:bg-red-600 text-white font-medium py-2 px-4 rounded-lg transition duration-200 text-sm"
                    >
                        Đăng xuất
                    </button>
                </div>

                {/* Filters Panel - Horizontal */}
                <FiltersPanel filters={filters} onFiltersChange={setFilters} />
            </div>

            {/* Content */}
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
                <div>
                    {paginatedProperties.length === 0 ? (
                        <div className="bg-white rounded-lg shadow-md p-12 text-center">
                            <svg
                                className="mx-auto h-16 w-16 text-gray-400 mb-4"
                                fill="none"
                                stroke="currentColor"
                                viewBox="0 0 24 24"
                            >
                                <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    strokeWidth={2}
                                    d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                                />
                            </svg>
                            <h3 className="text-xl font-semibold text-gray-900 mb-2">
                                Không tìm thấy bất động sản
                            </h3>
                            <p className="text-gray-600">
                                Thử thay đổi bộ lọc để xem thêm kết quả
                            </p>
                        </div>
                    ) : (
                        <>
                            {/* Properties Grid */}
                            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                                {paginatedProperties.map((property) => (
                                    <ListingCard
                                        key={property.id}
                                        property={property}
                                    />
                                ))}
                            </div>

                            {/* Pagination */}
                            <Pagination
                                currentPage={currentPage}
                                totalPages={totalPages}
                                onPageChange={setCurrentPage}
                            />
                        </>
                    )}
                </div>
            </div>
        </div>
    );
};

export default Home;
