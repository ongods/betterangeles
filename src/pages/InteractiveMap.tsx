import { useMemo, useState } from 'react';
import { ChevronDown, ExternalLink, SlidersHorizontal } from 'lucide-react';
import { Link, useSearchParams } from 'react-router-dom';
import { useUrlQueryParam } from '../hooks/useUrlQueryParam';
import SEO from '../components/SEO';
import Breadcrumbs from '../components/ui/Breadcrumbs';
import CityMap from '../components/ui/CityMap';
import { Heading } from '../components/ui/Heading';
import Section from '../components/ui/Section';
import SourceLinks from '../components/ui/SourceLinks';
import { Text } from '../components/ui/Text';
import {
  directionsUrl,
  distanceKm,
  mapLayers,
  mapPlaces,
  searchMapPlaces,
  validatedCoordinates,
} from '../data/map';

const layerLabelById = new Map<string, string>(mapLayers);

export default function InteractiveMap() {
  const [params, setParams] = useSearchParams();
  const urlQuery = params.get('q') ?? '';
  const layers = params.getAll('layer');
  const [showMap, setShowMap] = useState(true);
  const [layersOpen, setLayersOpen] = useState(false);

  const updateQuery = (value: string) => {
    const next = new URLSearchParams(params);
    if (value) next.set('q', value);
    else next.delete('q');
    setParams(next, { replace: true });
  };

  const [query, setQuery] = useUrlQueryParam(urlQuery, updateQuery);
  const [locationStatus, setLocationStatus] = useState('');
  const [origin, setOrigin] = useState<{
    latitude: number;
    longitude: number;
  } | null>(null);
  const [latitude, setLatitude] = useState('');
  const [longitude, setLongitude] = useState('');

  const entries = useMemo(
    () => searchMapPlaces(query, params.getAll('layer')),
    [query, params]
  );
  const verified = useMemo(
    () => entries.filter(item => validatedCoordinates(item.coordinates)),
    [entries]
  );
  const sorted = origin
    ? [...entries].sort((a, b) => {
        const first =
          a.coordinates && validatedCoordinates(a.coordinates)
            ? distanceKm(origin, a.coordinates)
            : Infinity;
        const second =
          b.coordinates && validatedCoordinates(b.coordinates)
            ? distanceKm(origin, b.coordinates)
            : Infinity;
        return first - second;
      })
    : entries;

  const toggleLayer = (id: string) => {
    const next = new URLSearchParams(params);
    next.delete('layer');
    (layers.includes(id)
      ? layers.filter(value => value !== id)
      : [...layers, id]
    ).forEach(value => next.append('layer', value));
    setParams(next, { replace: true });
  };

  const useLocation = () => {
    if (!navigator.geolocation) {
      setLocationStatus(
        'Location is unavailable in this browser. Enter coordinates or search a place name.'
      );
      return;
    }
    setLocationStatus('Finding your location…');
    navigator.geolocation.getCurrentPosition(
      position => {
        setOrigin({
          latitude: position.coords.latitude,
          longitude: position.coords.longitude,
        });
        setLocationStatus(
          'Location set for this visit. Nearby distances require verified facility coordinates.'
        );
      },
      () =>
        setLocationStatus(
          'Your location could not be obtained. Enter coordinates below or search by name.'
        ),
      { timeout: 10000, maximumAge: 60000 }
    );
  };

  const handleManualLocation = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const lat = Number(latitude);
    const lng = Number(longitude);
    if (
      !latitude.trim() ||
      !longitude.trim() ||
      !Number.isFinite(lat) ||
      !Number.isFinite(lng) ||
      Math.abs(lat) > 90 ||
      Math.abs(lng) > 180
    ) {
      setLocationStatus(
        'Enter a latitude from −90 to 90 and longitude from −180 to 180.'
      );
      return;
    }
    setOrigin({ latitude: lat, longitude: lng });
    setLocationStatus(
      'Manual location set. No distances are estimated for unverified places.'
    );
  };

  return (
    <>
      <SEO
        title="Interactive map"
        description="Browse Angeles City street context and sourced place records, with clear map-layer availability."
      />
      <main id="main-content" className="flex-grow">
        <Section ground="tint" border="bottom" className="py-10 md:py-14">
          <Breadcrumbs className="mb-6" />
          <Heading level={1}>Explore Angeles</Heading>
          <Text size="lead" measure>
            Find places in the available city records. The street map provides
            context; locations still need checking before we can place facility
            markers or give directions.
          </Text>
        </Section>

        <Section ground="paper">
          <div className="map-layout">
            <aside className="min-w-0" aria-label="Filter place records">
              <div className="search-panel">
                <label htmlFor="map-search">Search locations</label>
                <input
                  id="map-search"
                  type="search"
                  value={query}
                  onChange={event => setQuery(event.target.value)}
                  placeholder="School, office, or place…"
                />
                <button
                  type="button"
                  className={`mt-4 inline-flex min-h-11 w-full items-center justify-between gap-2 rounded-[2px] border px-3.5 text-sm font-semibold text-ink transition-colors duration-150 lg:hidden ${
                    layersOpen
                      ? 'border-ink bg-paper-tint'
                      : 'border-control-border bg-paper hover:border-ink hover:bg-paper-subtle'
                  }`}
                  aria-expanded={layersOpen}
                  aria-controls="map-layer-filters"
                  onClick={() => setLayersOpen(prev => !prev)}
                >
                  <span className="inline-flex items-center gap-2">
                    <SlidersHorizontal className="size-4" aria-hidden="true" />
                    <span>
                      {layersOpen ? 'Hide map layers' : 'Map layers'}
                      {layers.length ? ` (${layers.length})` : ''}
                    </span>
                  </span>
                  <ChevronDown
                    className={`size-4 shrink-0 transition-transform duration-150 ${
                      layersOpen ? 'rotate-180' : ''
                    }`}
                    aria-hidden="true"
                  />
                </button>
                <fieldset
                  id="map-layer-filters"
                  className={
                    layersOpen
                      ? 'mt-5 border-t border-rule pt-5'
                      : 'mt-5 hidden border-t border-rule pt-5 lg:block'
                  }
                >
                  <legend className="font-mono text-xs font-semibold uppercase tracking-[0.08em] text-ink">
                    Map layers
                  </legend>
                  <p className="mb-4 mt-2 text-sm leading-normal text-ink-muted">
                    Select layers to filter the place list. Geographic data is
                    pending for every layer.
                  </p>
                  <div className="layer-list">
                    {mapLayers.map(([id, label]) => {
                      const count = mapPlaces.filter(
                        place => place.layer === id
                      ).length;
                      return (
                        <label
                          key={id}
                          className="layer-option min-h-11 cursor-pointer items-start rounded-[2px] border border-control-border bg-paper px-3 py-2.5 text-ink transition-colors duration-150 hover:border-ink has-[input:checked]:border-brand-600 has-[input:checked]:bg-brand-50/40"
                        >
                          <input
                            type="checkbox"
                            checked={layers.includes(id)}
                            onChange={() => toggleLayer(id)}
                          />
                          <span className="min-w-0 font-medium text-ink">
                            {label}
                            <small className="mt-0.5 tabular-nums">
                              {count
                                ? `${count} text records · map data pending`
                                : 'Data pending'}
                            </small>
                          </span>
                        </label>
                      );
                    })}
                  </div>
                </fieldset>
                {(query || layers.length > 0) && (
                  <button
                    type="button"
                    className="action-button action-button-ghost mt-5 w-full"
                    onClick={() => setParams({})}
                  >
                    Clear filters
                  </button>
                )}
              </div>
            </aside>

            <div className="min-w-0">
              <div className="mb-4 flex flex-wrap items-center justify-between gap-4 border-b border-rule pb-4">
                <p
                  role="status"
                  aria-live="polite"
                  className="font-mono text-xs font-medium uppercase tracking-[0.08em] text-ink-muted tabular-nums"
                >
                  {entries.length} place records · {verified.length} verified
                  map positions
                </p>
                <button
                  type="button"
                  className="action-button action-button-ghost"
                  onClick={() => setShowMap(!showMap)}
                >
                  {showMap ? 'Use list only' : 'Show map'}
                </button>
              </div>

              {showMap && <CityMap places={verified} />}

              <div className="notice notice-caution my-6">
                <p className="mb-1.5 font-mono text-xs font-semibold uppercase tracking-[0.08em]">
                  Data availability
                </p>
                <Text size="sm" measure className="text-caution-ink">
                  No verified jeepney paths, hazard areas, road closures, or
                  emergency facility positions are available. This map cannot
                  assess safe routes or dispatch assistance.
                </Text>
              </div>

              <details className="group my-6 rounded-none border border-rule bg-paper p-5 sm:p-6">
                <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between gap-3 font-display text-lg font-semibold text-ink [&::-webkit-details-marker]:hidden">
                  <span>Find nearby services</span>
                  <ChevronDown
                    className="size-4 shrink-0 text-ink-muted transition-transform duration-150 group-open:rotate-180"
                    aria-hidden="true"
                  />
                </summary>
                <Text size="sm" measure className="mb-4 mt-2 text-ink-muted">
                  Distance sorting becomes available as facility positions are
                  verified. Your location stays in this page for this visit.
                </Text>
                <button
                  type="button"
                  className="action-button"
                  onClick={useLocation}
                >
                  Use my location
                </button>
                <form
                  className="search-panel mt-4"
                  onSubmit={handleManualLocation}
                >
                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label htmlFor="latitude">Latitude</label>
                      <input
                        id="latitude"
                        type="text"
                        inputMode="decimal"
                        value={latitude}
                        onChange={event => setLatitude(event.target.value)}
                      />
                    </div>
                    <div>
                      <label htmlFor="longitude">Longitude</label>
                      <input
                        id="longitude"
                        type="text"
                        inputMode="decimal"
                        value={longitude}
                        onChange={event => setLongitude(event.target.value)}
                      />
                    </div>
                  </div>
                  <button
                    type="submit"
                    className="action-button action-button-ghost mt-4"
                  >
                    Set manual location
                  </button>
                </form>
                {locationStatus && (
                  <p
                    role="status"
                    aria-live="polite"
                    className="mt-3 text-sm font-medium text-ink"
                  >
                    {locationStatus}
                  </p>
                )}
              </details>

              <div className="mb-4 mt-8">
                <p className="mb-1.5 font-mono text-xs font-medium uppercase tracking-[0.08em] text-ink-muted">
                  Place records
                </p>
                <Heading level={2} className="mb-0">
                  Places and published locations
                </Heading>
              </div>

              {entries.length === 0 ? (
                <div className="notice notice-info mt-4" role="status">
                  <Text size="sm" measure className="text-info-ink">
                    No place records match. Clear the filters or choose a layer
                    with text records. Missing data does not mean a facility or
                    route does not exist.
                  </Text>
                </div>
              ) : (
                <div
                  className="map-results"
                  tabIndex={0}
                  role="region"
                  aria-label="Searchable place list"
                >
                  {sorted.map(item => {
                    const directions = directionsUrl(item.coordinates);
                    const layerLabel =
                      layerLabelById.get(item.layer) ?? item.layer;
                    return (
                      <article key={item.id} className="py-5">
                        <p className="mb-1.5 font-mono text-xs font-medium uppercase tracking-[0.08em] text-ink-muted">
                          {layerLabel}
                        </p>
                        <Heading level={3} className="mb-2">
                          <Link
                            to={item.href}
                            className="text-ink no-underline transition-colors duration-150 hover:text-brand-600 hover:underline"
                          >
                            {item.name}
                          </Link>
                        </Heading>
                        <Text size="sm" measure>
                          {item.details}
                        </Text>
                        <p className="mt-3 font-mono text-xs font-medium uppercase tracking-[0.08em] text-ink-muted">
                          {directions
                            ? 'Position checked against the cited location source'
                            : 'Position not verified · directions pending'}
                        </p>
                        {directions && (
                          <p className="mt-2">
                            <a
                              href={directions}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="text-link inline-flex items-baseline gap-1 text-sm font-semibold"
                            >
                              Get directions in Google Maps
                              <ExternalLink
                                className="inline size-3.5 shrink-0 self-center"
                                aria-hidden="true"
                              />
                            </a>
                          </p>
                        )}
                        {origin && validatedCoordinates(item.coordinates) && (
                          <p className="mt-2 text-sm text-ink-body tabular-nums">
                            {distanceKm(origin, item.coordinates).toFixed(1)} km
                            straight-line distance; travel distance may differ.
                          </p>
                        )}
                        <SourceLinks ids={item.sourceIds} />
                      </article>
                    );
                  })}
                </div>
              )}
            </div>
          </div>
        </Section>

        <Section ground="tint" border="top">
          <p className="mb-1.5 font-mono text-xs font-medium uppercase tracking-[0.08em] text-ink-muted">
            Corrections &amp; feedback
          </p>
          <Heading level={2}>Report a location concern</Heading>
          <Text measure>
            A city reporting destination has not been confirmed.{' '}
            <Link to="/contact" className="text-link font-medium">
              Contact &amp; Help
            </Link>{' '}
            links to official systems and explains how to report an information
            correction to BetterAngeles. This site does not submit city reports.
          </Text>
        </Section>
      </main>
    </>
  );
}
