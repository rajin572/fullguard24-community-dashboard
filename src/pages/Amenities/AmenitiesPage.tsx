import { useState, useEffect } from "react";
import { useLocation } from "react-router-dom";
import PageWraper from "@/Components/ui/CustomUi/PageWraper";
import AmenitiesHeader, {
  AmenitiesHeaderTab,
} from "@/Components/Dashboard/Amenities/AmenitiesHeader";
import AmenitiesStatCards from "@/Components/Dashboard/Amenities/AmenitiesStatCards";
import AmenitiesDirectoryView from "@/Components/Dashboard/Amenities/AmenitiesDirectoryView";
import BookingsReservationsView from "@/Components/Dashboard/Amenities/BookingsReservationsView";
import ScheduleCalendarView from "@/Components/Dashboard/Amenities/ScheduleCalendarView";
import CreateAmenityModal from "@/Components/Dashboard/Amenities/CreateAmenityModal";
import AmenityDetailModal from "@/Components/Dashboard/Amenities/AmenityDetailModal";
import ReservationDetailModal from "@/Components/Dashboard/Amenities/ReservationDetailModal";
import BlockTimeSlotModal from "@/Components/Dashboard/Amenities/BlockTimeSlotModal";
import {
  DUMMY_AMENITIES,
  DUMMY_RESERVATIONS,
} from "@/Components/Dashboard/Amenities/amenityDummyData";
import { IAmenityItem, IAmenityReservationItem } from "@/types";
// import {
//   useGetAmenitiesQuery,
//   useGetReservationsQuery,
//   useApproveReservationMutation,
//   useRejectReservationMutation,
//   useDeleteAmenityMutation,
// } from "@/redux/features/amenity/amenityApi";
// import { tryCatchWrapper } from "@/utils/tryCatchWrapper";

interface AmenitiesPageProps {
  initialTab?: AmenitiesHeaderTab;
}

const AmenitiesPage = ({ initialTab }: AmenitiesPageProps) => {
  const location = useLocation();

  const getTabFromUrl = (): AmenitiesHeaderTab => {
    if (initialTab) return initialTab;
    const path = location.pathname;
    if (path.includes("/bookings")) return "bookings";
    if (path.includes("/schedule")) return "schedule";
    return "directory";
  };

  const [activeTab, setActiveTab] = useState<AmenitiesHeaderTab>(getTabFromUrl());

  useEffect(() => {
    setActiveTab(getTabFromUrl());
  }, [location.pathname, initialTab]);

  // Tab 1 (Directory) state
  const [amenitySearch, setAmenitySearch] = useState("");
  const [selectedAmenityCategory, setSelectedAmenityCategory] = useState("ALL");
  const [selectedAmenityStatus, setSelectedAmenityStatus] = useState("ALL");

  // Tab 2 (Bookings) state
  const [bookingSearch, setBookingSearch] = useState("");
  const [selectedBookingAmenity, setSelectedBookingAmenity] = useState("ALL");
  const [selectedBookingStatus, setSelectedBookingStatus] = useState("ALL");
  const [selectedBookingDate, setSelectedBookingDate] = useState("");
  const [bookingPage, setBookingPage] = useState(1);

  // Modals state
  const [isCreateAmenityOpen, setIsCreateAmenityOpen] = useState(false);
  const [selectedAmenity, setSelectedAmenity] = useState<IAmenityItem | null>(null);
  const [isAmenityDetailOpen, setIsAmenityDetailOpen] = useState(false);
  const [selectedReservation, setSelectedReservation] = useState<IAmenityReservationItem | null>(null);
  const [isReservationDetailOpen, setIsReservationDetailOpen] = useState(false);
  const [isBlockSlotOpen, setIsBlockSlotOpen] = useState(false);

  // TODO: wire to useGetAmenitiesQuery once the endpoint exists.
  // const { data: amenitiesData } = useGetAmenitiesQuery(
  //   {
  //     searchTerm: amenitySearch.length > 0 ? amenitySearch : undefined,
  //     category: selectedAmenityCategory !== "ALL" ? selectedAmenityCategory : undefined,
  //     status: selectedAmenityStatus !== "ALL" ? selectedAmenityStatus : undefined,
  //   },
  //   { refetchOnMountOrArgChange: true }
  // );
  // const amenities = amenitiesData?.data?.data ?? DUMMY_AMENITIES;

  const amenities = DUMMY_AMENITIES;

  // Filter amenities locally
  const filteredAmenities = amenities.filter((item) => {
    const matchesSearch =
      amenitySearch.length === 0 ||
      item.name.toLowerCase().includes(amenitySearch.toLowerCase()) ||
      item.tagline.toLowerCase().includes(amenitySearch.toLowerCase()) ||
      item.location.toLowerCase().includes(amenitySearch.toLowerCase()) ||
      item.category.toLowerCase().includes(amenitySearch.toLowerCase());

    const matchesCategory =
      selectedAmenityCategory === "ALL" || item.category === selectedAmenityCategory;

    const matchesStatus =
      selectedAmenityStatus === "ALL" || item.status === selectedAmenityStatus;

    return matchesSearch && matchesCategory && matchesStatus;
  });

  // TODO: wire to useGetReservationsQuery once the endpoint exists.
  // const { data: reservationsData } = useGetReservationsQuery(
  //   {
  //     page: bookingPage,
  //     limit: 10,
  //     searchTerm: bookingSearch.length > 0 ? bookingSearch : undefined,
  //     amenity: selectedBookingAmenity !== "ALL" ? selectedBookingAmenity : undefined,
  //     status: selectedBookingStatus !== "ALL" ? selectedBookingStatus : undefined,
  //     date: selectedBookingDate || undefined,
  //   },
  //   { refetchOnMountOrArgChange: true }
  // );
  // const reservations = reservationsData?.data?.data ?? DUMMY_RESERVATIONS;

  const reservations = DUMMY_RESERVATIONS;

  // Filter reservations locally
  const filteredReservations = reservations.filter((item) => {
    const matchesSearch =
      bookingSearch.length === 0 ||
      item.residentName.toLowerCase().includes(bookingSearch.toLowerCase()) ||
      item.lotNumber.toLowerCase().includes(bookingSearch.toLowerCase()) ||
      item.reservationCode.toLowerCase().includes(bookingSearch.toLowerCase()) ||
      item.amenityName.toLowerCase().includes(bookingSearch.toLowerCase());

    const matchesAmenity =
      selectedBookingAmenity === "ALL" || item.amenityName === selectedBookingAmenity;

    const matchesStatus =
      selectedBookingStatus === "ALL" || item.status === selectedBookingStatus;

    const matchesDate =
      !selectedBookingDate || item.scheduledDate === selectedBookingDate;

    return matchesSearch && matchesAmenity && matchesStatus && matchesDate;
  });

  // Action handlers
  const handleViewAmenity = (amenity: IAmenityItem) => {
    setSelectedAmenity(amenity);
    setIsAmenityDetailOpen(true);
  };

  const handleEditAmenity = (amenity: IAmenityItem) => {
    setSelectedAmenity(amenity);
    setIsCreateAmenityOpen(true);
  };

  const handleDeactivateAmenity = (_amenity: IAmenityItem) => {
    // TODO: wire to useDeleteAmenityMutation once the endpoint exists.
  };

  const handleReviewReservation = (reservation: IAmenityReservationItem) => {
    setSelectedReservation(reservation);
    setIsReservationDetailOpen(true);
  };

  const handleApproveReservation = (_reservation: IAmenityReservationItem) => {
    // TODO: wire to useApproveReservationMutation once the endpoint exists.
  };

  const handleRejectReservation = (_reservation: IAmenityReservationItem) => {
    // TODO: wire to useRejectReservationMutation once the endpoint exists.
  };

  return (
    <PageWraper>
      <div className="space-y-6">
        {/* Module Header with Sub-tabs */}
        <AmenitiesHeader
          activeTab={activeTab}
          onTabChange={setActiveTab}
          amenitiesCount={amenities.length}
          pendingRequestsCount={2}
        />

        {/* 4 Stat Cards */}
        <AmenitiesStatCards
          totalAmenities={7}
          activeCount={7}
          pendingRequests={2}
          upcomingConfirmed={4}
        />

        {/* Tab 1: Amenities Directory */}
        {activeTab === "directory" && (
          <AmenitiesDirectoryView
            amenities={filteredAmenities}
            searchTerm={amenitySearch}
            setSearchTerm={setAmenitySearch}
            selectedCategory={selectedAmenityCategory}
            setSelectedCategory={setSelectedAmenityCategory}
            selectedStatus={selectedAmenityStatus}
            setSelectedStatus={setSelectedAmenityStatus}
            onOpenCreate={() => setIsCreateAmenityOpen(true)}
            onViewDetails={handleViewAmenity}
            onEdit={handleEditAmenity}
            onDeactivate={handleDeactivateAmenity}
          />
        )}

        {/* Tab 2: Bookings & Reservations */}
        {activeTab === "bookings" && (
          <BookingsReservationsView
            reservations={filteredReservations}
            searchTerm={bookingSearch}
            setSearchTerm={setBookingSearch}
            selectedAmenity={selectedBookingAmenity}
            setSelectedAmenity={setSelectedBookingAmenity}
            selectedStatus={selectedBookingStatus}
            setSelectedStatus={setSelectedBookingStatus}
            selectedDate={selectedBookingDate}
            setSelectedDate={setSelectedBookingDate}
            currentPage={bookingPage}
            setCurrentPage={setBookingPage}
            onReview={handleReviewReservation}
            onApprove={handleApproveReservation}
            onReject={handleRejectReservation}
          />
        )}

        {/* Tab 3: Schedule / Calendar */}
        {activeTab === "schedule" && (
          <ScheduleCalendarView
            onOpenBlockSlotModal={() => setIsBlockSlotOpen(true)}
            onSelectEvent={(evt) => {
              const matched = reservations.find(
                (r) => r.residentName.includes(evt.title.split(" (")[0])
              );
              if (matched) {
                handleReviewReservation(matched);
              }
            }}
          />
        )}

        {/* Modals */}
        <CreateAmenityModal
          open={isCreateAmenityOpen}
          onOpenChange={setIsCreateAmenityOpen}
        />

        <AmenityDetailModal
          open={isAmenityDetailOpen}
          onOpenChange={setIsAmenityDetailOpen}
          amenity={selectedAmenity}
          onEdit={handleEditAmenity}
          onDeactivate={handleDeactivateAmenity}
        />

        <ReservationDetailModal
          open={isReservationDetailOpen}
          onOpenChange={setIsReservationDetailOpen}
          reservation={selectedReservation}
        />

        <BlockTimeSlotModal
          open={isBlockSlotOpen}
          onOpenChange={setIsBlockSlotOpen}
        />
      </div>
    </PageWraper>
  );
};

export default AmenitiesPage;
