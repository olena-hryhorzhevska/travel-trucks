"use client";

import styles from "./CamperCard.module.css";
import Link from "next/link";
import { Camper } from "@/types/camper";
import Image from "next/image";
import { useState } from "react";

interface CamperCardProps {
  camper: Camper;
}

export default function CamperCard({ camper }: CamperCardProps) {
  const {
    id,
    name,
    price,
    rating,
    reviews,
    location,
    description,
    gallery,
    transmission,
    engine,
    AC,
    kitchen,
    TV,
  } = camper;
  const [isliked, setLiked] = useState(false);

  function capitalizeFirstLetter(str: string) {
    return str.charAt(0).toUpperCase() + str.slice(1);
  }

  return (
    <div className={styles.card}>
      <div className={styles.imageWrapper}>
        <Image
          src={gallery[0].thumb}
          alt={name}
          className={styles.image}
          width={292}
          height={320}
        />
      </div>
      <div className={styles.content}>
        <div className={styles.topRow}>
          <h2 className={styles.title}>{name}</h2>

          <div className={styles.right}>
            <div className={styles.price}>€{price}.00</div>
            <button
              className={styles.favorite}
              onClick={() => setLiked(!isliked)}
            >
              <svg width="26" height="24">
                <use
                  href={
                    isliked
                      ? "/icons/sprite.svg#heartred"
                      : "/icons/sprite.svg#heart"
                  }
                />
              </svg>
            </button>
          </div>
        </div>

        <div className={styles.meta}>
          <span className={styles.star}>
            <svg width="16" height="16">
              <use href="/icons/sprite.svg#starfilled" />
            </svg>
            {rating}({reviews.length} Reviews)
          </span>

          <span className={styles.location}>
            <svg width="16" height="16">
              <use href="/icons/sprite.svg#book" />
            </svg>
            {location}
          </span>
        </div>

        <p className={styles.description}>{description}</p>

        <div className={styles.features}>
          {transmission ? (
            <div className={styles.feature}>
              <svg width="20" height="20">
                <use href="/icons/sprite.svg#diagram" />
              </svg>
              Automatic
            </div>
          ) : null}

          {engine ? (
            <div className={styles.feature}>
              <svg width="20" height="20">
                <use href="/icons/sprite.svg#fuel" />
              </svg>
              {capitalizeFirstLetter(engine)}
            </div>
          ) : null}

          {kitchen ? (
            <div className={styles.feature}>
              <svg width="20" height="20">
                <use href="/icons/sprite.svg#kitchen" />
              </svg>
              Kitchen
            </div>
          ) : null}

          {AC ? (
            <div className={styles.feature}>
              <svg width="20" height="20">
                <use href="/icons/sprite.svg#wind" />
              </svg>
              AC
            </div>
          ) : null}

          {TV ? (
            <div className={styles.feature}>
              <svg width="20" height="20">
                <use href="/icons/sprite.svg#tv" />
              </svg>
              TV
            </div>
          ) : null}
        </div>

        <Link href={`/catalog/${id}`} className={styles.button}>
          Show more
        </Link>
      </div>
    </div>
  );
}
