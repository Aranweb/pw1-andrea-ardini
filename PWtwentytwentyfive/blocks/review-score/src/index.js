import { registerBlockType } from "@wordpress/blocks";
import { useBlockProps, InspectorControls, PanelColorSettings } from "@wordpress/block-editor";
import { PanelBody, RangeControl } from "@wordpress/components";
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faStarHalfAlt, faStar as solidStar } from '@fortawesome/free-solid-svg-icons';
import { faStar as regularStar } from '@fortawesome/free-regular-svg-icons';
import block from "../block.json";
import './style.css';


registerBlockType(block.name, {
  title: block.title,
  description: block.description,
  attributes: block.attributes,

  edit({ attributes, setAttributes }) {
    let { rating, starColor, backgroundColor } = attributes;

    rating = Number(rating) || 0;

    const fullStars = Math.floor(rating);
    const half = rating % 1 >= 0.5;
    const emptyStars = 5 - fullStars - (half ? 1 : 0);

    const blockProps = useBlockProps();

    const renderStars = () => (
      <div className="stars">
        {[...Array(fullStars)].map((_, i) => (
          <FontAwesomeIcon
            key={`f-${i}`}
            icon={solidStar}
            className="star full"
            style={{ color: starColor }}
          />
        ))}
        {half && (
          <FontAwesomeIcon
            icon={faStarHalfAlt}
            className="star half"
            style={{ color: starColor }}
          />
        )}
        {[...Array(emptyStars)].map((_, i) => (
          <FontAwesomeIcon
            key={`e-${i}`}
            icon={regularStar}
            className="star empty"
            style={{ color: starColor }}
          />
        ))}
      </div>
    );

    return (
      <>
        <InspectorControls>
          <PanelBody title="Impostazioni Punteggio">
            <RangeControl
              label="Punteggio"
              min={0}
              max={5}
              step={0.5}
              value={rating}
              onChange={(val) => setAttributes({ rating: val })}
            />
          </PanelBody>
          <PanelColorSettings
            title="Colori"
            colorSettings={[
              {
                label: "Colore Stelle",
                value: starColor,
                onChange: (color) => setAttributes({ starColor: color })
              },
              {
                label: "Sfondo",
                value: backgroundColor,
                onChange: (color) => setAttributes({ backgroundColor: color })
              }
            ]}
          />
        </InspectorControls>

        <div {...blockProps}>
          <div className="review-rating-block" style={{ backgroundColor }}>
            <div style={{ fontSize: '2rem' }}>
                {renderStars()}
            </div>
          </div>
        </div>
      </>
    );
  },

  save({ attributes }) {
    let { rating, starColor, backgroundColor } = attributes;

    rating = Number(rating) || 0;

    const full = Math.floor(rating);
    const half = rating % 1 >= 0.5;
    const empty = 5 - full - (half ? 1 : 0);
    const blockProps = useBlockProps.save();

    return (
      <div className="review-rating-block" style={{ backgroundColor }}>
        <div style={{ fontSize: '2rem' }}>
          <div className="stars">
            {[...Array(full)].map((_, i) => (
              <FontAwesomeIcon
              key={`f-${i}`}
              icon={solidStar}
              className="star full"
              style={{ color: starColor }}
              />
            ))}
            {half && (
              <FontAwesomeIcon
              icon={faStarHalfAlt}
              className="star half"
              style={{ color: starColor }}
              />
            )}
            {[...Array(empty)].map((_, i) => (
              <FontAwesomeIcon
              key={`e-${i}`}
              icon={regularStar}
              className="star empty"
              style={{ color: starColor }}
              />
            ))}
          </div>
        </div>
      </div>
    );
  }
});


