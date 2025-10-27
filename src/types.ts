// API Response Types based on Real Estate API.yaml

export interface User {
    id: number;
    username: string;
    first_name: string;
    last_name: string;
    email: string;
}

export interface LandType {
    id: number;
    name: string;
    description: string;
}

export interface PropertyStatus {
    id: number;
    name: string;
    description: string | null;
    is_active: boolean;
}

export interface Property {
    id: string;
    address: string;
    land_type: LandType;
    property_status: PropertyStatus;
    land_area: string;
    facade_length: string | null;
    asking_price: number | null;
    asking_price_display: string;
    note: string | null;
    commission_rate: string | null;
    price_per_sqm: string;
    price_per_sqm_display: string;
    is_active: boolean;
    created_by: User;
    created_at: string;
    // Additional fields for mock
    image_url?: string;
    verified?: boolean;
}

export interface PaginatedPropertyList {
    count: number;
    next: string | null;
    previous: string | null;
    results: Property[];
}

// Filter Types
export interface Filters {
    verified: boolean;
    landType: number | null; // Changed from array to single value
    priceMin: number | null; // Changed from priceRange to min/max
    priceMax: number | null;
    areaMin: number | null;
    areaMax: number | null;
    searchQuery: string;
}

export type PriceRange = "<=1" | "1-3" | "3-7" | ">7" | "all";

export interface PriceRangeOption {
    value: PriceRange;
    label: string;
    min: number;
    max: number | null;
}

// Pagination
export interface PaginationState {
    currentPage: number;
    itemsPerPage: number;
    totalItems: number;
}
