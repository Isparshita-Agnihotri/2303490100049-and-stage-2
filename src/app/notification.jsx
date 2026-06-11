"use client";

import {
  useState,
  useEffect,
} from "react";

import {
  Container,
  Pagination,
} from "@mui/material";

import FilterBar from "@/components/FilterBar";
import NotificationCard from "@/components/NotificationCard";

import {
  getNotifications,
} from "@/services/api";

import {
  getViewed,
  markViewed,
} from "@/utils/viewed";

export default function Notifications() {
  const [notifications,
    setNotifications] = useState([]);

  const [page, setPage] =
    useState(1);

  const [type, setType] =
    useState("");

  const viewed = getViewed();

  useEffect(() => {
    loadData();
  }, [page, type]);

  async function loadData() {
    try {
      const data =
        await getNotifications(
          page,
          10,
          type
        );

      setNotifications(data);
    } catch (err) {
      console.error(err);
    }
  }

  return (
    <Container>
      <h1>Notifications</h1>

      <FilterBar
        value={type}
        setValue={setType}
      />

      {notifications.map((n) => (
        <NotificationCard
          key={n.ID}
          notification={n}
          viewed={viewed.includes(
            n.ID
          )}
          onClick={() =>
            markViewed(n.ID)
          }
        />
      ))}

      <Pagination
        page={page}
        count={10}
        onChange={(
          e,
          value
        ) => setPage(value)}
      />
    </Container>
  );
}