// components/withAuth.js

import React from "react";
import { useRouter } from "next/router";
import useAuth from "../hooks/useAuth";
import { Container, Text } from '@nextui-org/react';

const withAuth = (Component) => {
  return (props) => {
    const { user, loading } = useAuth();
    const router = useRouter();

    if (loading) {
      return (
        <Container center="true">
          <Text>Loading...</Text>
        </Container>
      );
    }

    if (!user) {
      router.replace("/login");
      return null;
    }

    return <Component {...props} />;
  };
};

export default withAuth;
