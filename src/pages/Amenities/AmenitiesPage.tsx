import { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import PageWraper from "@/Components/ui/CustomUi/PageWraper";
import ConfirmModal from "@/Components/ui/CustomUi/Modal/ConfirmModal";
import AmenitiesHeader, { AmenitiesHeaderTab } from "@/Components/Dashboard/Amenities/AmenitiesHeader";
import AmenitiesStatCards from "@/Components/Dashboard/Amenities/AmenitiesStatCards";
import AmenitiesDirectoryView from "@/Components/Dashboard/Amenities/AmenitiesDirectoryView";
import BookingsReservationsView from "@/Components/Dashboard/Amenities/BookingsReservationsView";
import ScheduleCalendarView from "@/Components/Dashboard/Amenities/ScheduleCalendarView";
import AmenityFormModal from "@/Components/Dashboard/Amenities/AmenityFormModal";
import AmenityDetailModal from "@/Components/Dashboard/Amenities/AmenityDetailModal";
import ReservationDetailModal from "@/Components/Dashboard/Amenities/ReservationDetailModal";
import RecordOfficePaymentModal from "@/Components/Dashboard/Amenities/RecordOfficePaymentModal";
import BlockTimeSlotModal, { IBlockSlotTarget } from "@/Components/Dashboard/Amenities/BlockTimeSlotModal";
import BlockedDatesModal from "@/Components/Dashboard/Amenities/BlockedDatesModal";
import { IPickedAmenity } from "@/Components/Dashboard/Amenities/AmenityPicker";
import { IAmenity, IAmenityBooking } from "@/types";
import { useToggleAmenityStatusMutation } from "@/redux/features/amenity/amenityApi";
import tryCatchWrapper from "@/utils/tryCatchWrapper";

interface AmenitiesPageProps {
  initialTab?: AmenitiesHeaderTab;
}

const tabFromPath = (path: string): AmenitiesHeaderTab => {
  if (path.includes("/bookings")) return "bookings";
  if (path.includes("/schedule")) return "schedule";
  return "directory";
};

const toPicked = (amenity: IAmenity): IPickedAmenity => ({ id: amenity.id, name: amenity.amenity_name });

const AmenitiesPage = ({ initialTab }: AmenitiesPageProps) => {
  const location = useLocation();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState<AmenitiesHeaderTab>(initialTab ?? tabFromPath(location.pathname));

  useEffect(() => {
    setActiveTab(initialTab ?? tabFromPath(location.pathname));
  }, [location.pathname, initialTab]);

  const [formState, setFormState] = useState<{ open: boolean; amenityId: number | null }>({ open: false, amenityId: null });
  const [detailState, setDetailState] = useState<{ open: boolean; amenityId: number | null }>({ open: false, amenityId: null });
  const [bookingState, setBookingState] = useState<{ open: boolean; booking: IAmenityBooking | null }>({
    open: false,
    booking: null,
  });
  const [paymentState, setPaymentState] = useState<{ open: boolean; booking: IAmenityBooking | null }>({
    open: false,
    booking: null,
  });
  const [blockTarget, setBlockTarget] = useState<IBlockSlotTarget | null>(null);
  const [isBlockOpen, setIsBlockOpen] = useState(false);
  const [blockedAmenity, setBlockedAmenity] = useState<IPickedAmenity | null>(null);
  const [isBlockedOpen, setIsBlockedOpen] = useState(false);
  const [scheduleAmenity, setScheduleAmenity] = useState<IPickedAmenity | null>(null);
  const [togglingAmenity, setTogglingAmenity] = useState<IAmenity | null>(null);

  const [toggleAmenityStatus, { isLoading: isToggling }] = useToggleAmenityStatusMutation();

  const openForm = (amenityId: number | null) => setFormState({ open: true, amenityId });
  const openDetails = (amenity: IAmenity) => setDetailState({ open: true, amenityId: amenity.id });
  const openBooking = (booking: IAmenityBooking) => setBookingState({ open: true, booking });
  const openRecordPayment = (booking: IAmenityBooking) => setPaymentState({ open: true, booking });
  const openBlock = (target: IBlockSlotTarget) => {
    setBlockTarget(target);
    setIsBlockOpen(true);
  };
  const openBlockedDates = (amenity: IPickedAmenity) => {
    setBlockedAmenity(amenity);
    setIsBlockedOpen(true);
  };
  const openSchedule = (amenity: IAmenity) => {
    setScheduleAmenity(toPicked(amenity));
    navigate("/admin/amenities/schedule");
  };

  // PUT /v1/amenities/:id/status
  const handleToggleStatus = async (amenity: IAmenity) => {
    const res = await tryCatchWrapper(
      toggleAmenityStatus,
      { params: { id: amenity.id } },
      { toastLoadingMessage: amenity.status === "active" ? "Deactivating amenity..." : "Activating amenity..." }
    );
    if (res?.success) setTogglingAmenity(null);
  };

  const isDeactivating = togglingAmenity?.status === "active";

  return (
    <PageWraper>
      <div className="space-y-6">
        <AmenitiesHeader activeTab={activeTab} onTabChange={setActiveTab} />
        <AmenitiesStatCards />

        {activeTab === "directory" && (
          <AmenitiesDirectoryView
            onOpenCreate={() => openForm(null)}
            onViewDetails={openDetails}
            onEdit={(amenity) => openForm(amenity.id)}
            onToggleStatus={setTogglingAmenity}
          />
        )}

        {activeTab === "bookings" && (
          <BookingsReservationsView onReview={openBooking} onRecordPayment={openRecordPayment} />
        )}

        {activeTab === "schedule" && (
          <ScheduleCalendarView
            amenity={scheduleAmenity}
            onAmenityChange={setScheduleAmenity}
            onSelectBooking={openBooking}
          />
        )}

        <AmenityFormModal
          open={formState.open}
          onOpenChange={(open) => setFormState((current) => ({ ...current, open }))}
          amenityId={formState.amenityId}
        />

        <AmenityDetailModal
          open={detailState.open}
          onOpenChange={(open) => setDetailState((current) => ({ ...current, open }))}
          amenityId={detailState.amenityId}
          onEdit={(amenity) => openForm(amenity.id)}
          onToggleStatus={setTogglingAmenity}
          onViewSchedule={openSchedule}
          onViewBlockedDates={(amenity) => openBlockedDates(toPicked(amenity))}
          onBlockSlot={(amenity) => openBlock({ amenityId: amenity.id, amenityName: amenity.amenity_name })}
        />

        <ReservationDetailModal
          open={bookingState.open}
          onOpenChange={(open) => setBookingState((current) => ({ ...current, open }))}
          booking={bookingState.booking}
        />

        <RecordOfficePaymentModal
          open={paymentState.open}
          onOpenChange={(open) => setPaymentState((current) => ({ ...current, open }))}
          booking={paymentState.booking}
        />

        <BlockTimeSlotModal open={isBlockOpen} onOpenChange={setIsBlockOpen} target={blockTarget} />

        <BlockedDatesModal
          open={isBlockedOpen}
          onOpenChange={setIsBlockedOpen}
          amenity={blockedAmenity}
          onBlockSlot={() => {
            if (!blockedAmenity) return;
            setIsBlockedOpen(false);
            openBlock({ amenityId: blockedAmenity.id, amenityName: blockedAmenity.name });
          }}
        />

        <ConfirmModal<IAmenity>
          open={togglingAmenity != null}
          onCancel={() => setTogglingAmenity(null)}
          currentRecord={togglingAmenity}
          onConfirm={handleToggleStatus}
          title={isDeactivating ? "Deactivate Amenity" : "Activate Amenity"}
          description={
            isDeactivating
              ? `Residents won't be able to book ${togglingAmenity?.amenity_name} until it is activated again.`
              : `Make ${togglingAmenity?.amenity_name} available for resident bookings again?`
          }
          confirmText={isDeactivating ? "Deactivate" : "Activate"}
          variant={isDeactivating ? "danger" : "success"}
          iconPreset={isDeactivating ? "block" : "unblock"}
          loading={isToggling}
        />
      </div>
    </PageWraper>
  );
};

export default AmenitiesPage;
