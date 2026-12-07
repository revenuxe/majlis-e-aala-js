-- Retire Tours & Travels. Catering data and shared customer accounts remain intact.
begin;
drop function if exists public.submit_travel_booking(jsonb);
drop function if exists public.get_my_travel_bookings(integer, integer);
drop function if exists public.get_my_travel_booking(text);
drop function if exists public.cancel_customer_travel_booking(text);
drop function if exists public.delete_admin_travel_booking(uuid);
drop table if exists public.travel_booking_requests;
drop table if exists public.travel_departures;
drop table if exists public.travel_packages;
drop table if exists public.travel_hero_carousels;
drop table if exists public.travel_catalogue_imports;
drop function if exists public.validate_travel_flight_options();
commit;
