self.__BUILD_MANIFEST = {
  "__rewrites": {
    "afterFiles": [
      {
        "source": "/api/auth/:path*/",
        "destination": "/api/auth/:path*"
      },
      {
        "source": "/explore",
        "destination": "/"
      },
      {
        "source": "/life-stages",
        "destination": "/"
      },
      {
        "source": "/mental-health-nutrition",
        "destination": "/"
      },
      {
        "source": "/kids",
        "destination": "/"
      },
      {
        "source": "/everyday",
        "destination": "/"
      },
      {
        "source": "/weekly-bloom",
        "destination": "/"
      },
      {
        "source": "/easy-mode",
        "destination": "/"
      },
      {
        "source": "/food-lens",
        "destination": "/"
      },
      {
        "source": "/food-atlas",
        "destination": "/"
      },
      {
        "source": "/quick-log",
        "destination": "/"
      },
      {
        "source": "/journal",
        "destination": "/"
      },
      {
        "source": "/visit-prep",
        "destination": "/"
      },
      {
        "source": "/about",
        "destination": "/"
      },
      {
        "source": "/privacy",
        "destination": "/"
      },
      {
        "source": "/sitemap",
        "destination": "/"
      }
    ],
    "beforeFiles": [],
    "fallback": []
  },
  "sortedPages": [
    "/_app",
    "/_error"
  ]
};self.__BUILD_MANIFEST_CB && self.__BUILD_MANIFEST_CB()