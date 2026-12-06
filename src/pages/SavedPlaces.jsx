import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import PropertyCard from '../components/PropertyCard';
import { useSavedProperties } from '../Context/SavedproperitiesContext';

export default function SavedPlaces() {
  const { savedProperties, savedCount } = useSavedProperties();
  const [forceEmptyState, setForceEmptyState] = useState(false);

  const normalizedSaved = savedProperties.map((p) => ({
    ...p,
    id: p.id || p._id,
    image: p.image || p.image_url,
    address: p.address || `${p.zone || ''}${p.city ? `, ${p.city}` : ''}`,
    transitHub: p.transitHub || p.transit?.line || 'Public Transit',
    transitTime: p.transitTime || p.transit?.time || '',
    billsIncluded: p.billsIncluded !== undefined ? p.billsIncluded : true,
  }));

  // Financial calculations
  const totalRent = savedProperties.reduce((sum, p) => sum + p.price, 0);
  const avgRent = savedCount > 0 ? Math.round(totalRent / savedCount) : 0;
  // Estimated Kela housing supplement (up to 80% of acceptable ceiling ~ €400)
  const estimatedKelaBenefit = Math.round(avgRent * 0.45);

  const showEmpty = forceEmptyState || savedCount === 0;

  return (
    <div className="page-wrapper">
      {/* Page Title & View Toggle */}
      <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: 'var(--spacing-md)', marginBottom: 'var(--spacing-lg)' }}>
        <div>
          <div className="pill-badge badge-orange" style={{ marginBottom: '8px' }}>
            <span className="material-symbols-outlined" style={{ fontSize: '16px' }}>bookmark</span>
            Tanya's Resident Wishlist
          </div>
          <h1 className="display-title">Tanya's Saved Places</h1>
          <p className="section-subtitle">
            Review and compare your bookmarked student accommodations in Helsinki, Espoo, and Vantaa.
          </p>
        </div>

        {/* View Tabs */}
        <div style={{ display: 'flex', gap: '4px', backgroundColor: 'var(--color-surface-low)', padding: '4px', borderRadius: 'var(--radius-lg)', border: '1px solid var(--color-surface-high)' }}>
          <button
            type="button"
            className={`btn ${!forceEmptyState ? 'btn-primary' : 'btn-ghost'}`}
            style={{ padding: '6px 14px', fontSize: '13px' }}
            onClick={() => setForceEmptyState(false)}
          >
            <span className="material-symbols-outlined" style={{ fontSize: '16px' }}>bookmark</span>
            Saved Places ({savedCount})
          </button>
          <button
            type="button"
            className={`btn ${forceEmptyState ? 'btn-primary' : 'btn-ghost'}`}
            style={{ padding: '6px 14px', fontSize: '13px' }}
            onClick={() => setForceEmptyState(true)}
          >
            <span className="material-symbols-outlined" style={{ fontSize: '16px' }}>inventory_2</span>
            Empty State Preview
          </button>
        </div>
      </div>

      {!showEmpty ? (
        <>
          {/* Commitment Summary Widget */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: 'var(--spacing-md)', marginBottom: 'var(--spacing-xl)' }}>
            <div className="feature-box" style={{ background: 'var(--color-surface-lowest)' }}>
              <span style={{ fontSize: '12px', fontWeight: 700, color: 'var(--color-outline)' }}>SAVED HOMES</span>
              <p style={{ fontSize: '24px', fontWeight: 800, color: 'var(--color-primary)' }}>{savedCount} Units</p>
              <span style={{ fontSize: '12px', color: 'var(--color-on-surface-variant)' }}>Across A &amp; B Zones</span>
            </div>

            <div className="feature-box" style={{ background: 'var(--color-surface-lowest)' }}>
              <span style={{ fontSize: '12px', fontWeight: 700, color: 'var(--color-outline)' }}>AVERAGE MONTHLY RENT</span>
              <p style={{ fontSize: '24px', fontWeight: 800, color: 'var(--color-primary)' }}>€{avgRent} / mo</p>
              <span style={{ fontSize: '12px', color: 'var(--color-secondary)' }}>All utilities included</span>
            </div>

            <div className="feature-box" style={{ background: 'var(--color-surface-lowest)' }}>
              <span style={{ fontSize: '12px', fontWeight: 700, color: 'var(--color-outline)' }}>ESTIMATED KELA ALLOWANCE</span>
              <p style={{ fontSize: '24px', fontWeight: 800, color: 'var(--color-tertiary)' }}>~ €{estimatedKelaBenefit} / mo</p>
              <span style={{ fontSize: '12px', color: 'var(--color-on-surface-variant)' }}>General housing benefit (asumistuki)</span>
            </div>

            <div className="feature-box" style={{ background: 'var(--color-primary-fixed)' }}>
              <span style={{ fontSize: '12px', fontWeight: 700, color: 'var(--color-primary)' }}>ESTIMATED NET EXPENSE</span>
              <p style={{ fontSize: '24px', fontWeight: 800, color: 'var(--color-primary)' }}>~ €{avgRent - estimatedKelaBenefit} / mo</p>
              <span style={{ fontSize: '12px', color: 'var(--color-primary)' }}>Out-of-pocket student cost</span>
            </div>
          </div>

          {/* Saved Property Cards Grid */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))', gap: 'var(--spacing-lg)' }}>
            {savedProperties.map((prop) => (
              <PropertyCard key={prop.id} property={prop} />
            ))}
          </div>
        </>
      ) : (
        /* Empty State */
        <div className="placeholder-card" style={{ textAlign: 'center', padding: 'var(--spacing-2xl) var(--spacing-xl)' }}>
          <div
            style={{
              width: '64px',
              height: '64px',
              borderRadius: 'var(--radius-full)',
              backgroundColor: 'var(--color-surface-low)',
              color: 'var(--color-outline)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              margin: '0 auto var(--spacing-md)'
            }}
          >
            <span className="material-symbols-outlined" style={{ fontSize: '32px' }}>
              bookmark_border
            </span>
          </div>
          <h3 style={{ fontSize: '20px', fontWeight: 700, color: 'var(--color-primary)', marginBottom: '8px' }}>
            No saved student places yet
          </h3>
          <p style={{ fontSize: '14px', color: 'var(--color-on-surface-variant)', maxWidth: '420px', margin: '0 auto var(--spacing-lg)' }}>
            Bookmark your preferred student studios in Otaniemi, Kallio, and Tikkurila to easily compare rents,
            commute durations, and submit verified applications.
          </p>
          <Link to="/" className="btn btn-secondary">
            Explore UniStay Accommodations
            <span className="material-symbols-outlined" style={{ fontSize: '16px' }}>
              arrow_forward
            </span>
          </Link>
        </div>
      )}

      {/* Screen Spec Placeholder Card */}
      <div className="placeholder-card" style={{ marginTop: 'var(--spacing-2xl)' }}>
        <div className="placeholder-header">
          <div className="placeholder-icon">
            <span className="material-symbols-outlined">favorite</span>
          </div>
          <div>
            <span className="pill-badge badge-olive">Screen 5 Spec (Stitch #ec99c1039cf34e9cbbe031e9daf375ad)</span>
            <h3 className="section-title" style={{ marginTop: '4px' }}>Tanya's Saved Places Screen</h3>
            <p className="section-subtitle">
              Connected to SavedPropertiesContext with real-time reactive add/remove operations.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
