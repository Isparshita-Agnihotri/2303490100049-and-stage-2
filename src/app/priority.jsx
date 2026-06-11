"use client";

import {
  useState,
  useEffect,
} from "react";

import {
  Container,
  Select,
  MenuItem,
} from "@mui/material";

import NotificationCard from "@/components/NotificationCard";

import {
  getNotifications,
} from "@/services/api";

import {
  getTopNotifications,
} from "@/utils/priority";

export default function Priority() {
  const [topN, setTopN] =
    useState(10);

  const [notifications,
    setNotifications] =
    useState([]);

  useEffect(() => {
    async function load() {
      const data =
        await getNotifications(
          1,
          100
        );

      setNotifications(data);
    }

    load();
  }, []);

  const topNotifications =
    getTopNotifications(
      notifications,
      topN
    );

  return (
    <Container>
      <h1>
        Priority Inbox
      </h1>

      <Select
        value={topN}
        onChange={(e) =>
          setTopN(
            Number(
              e.target.value
            )
          )
        }
      >
        <MenuItem value={10}>
          Top 10
        </MenuItem>
        <MenuItem value={15}>
          Top 15
        </MenuItem>
        <MenuItem value={20}>
          Top 20
        </MenuItem>
      </Select>

      {topNotifications.map(
        (notification) => (
          <NotificationCard
            key={notification.ID}
            notification={
              notification
            }
          />
        )
      )}
    </Container>
  );
}