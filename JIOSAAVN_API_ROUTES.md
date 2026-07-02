# JioSaavn Unofficial API - Complete Route Documentation

> **Base URL:** `https://www.jiosaavn.com/api.php`
>
> All endpoints use `GET` with the `__call` parameter to specify the operation.
> Required query params for every request: `_format=json`, `_marker=0`, `api_version=4`, `ctx=web6dot0`

---

## Table of Contents

1. [Search](#search)
2. [Songs](#songs)
3. [Albums](#albums)
4. [Artists](#artists)
5. [Playlists](#playlists)
6. [Web API (Link-based)](#web-api-link-based)
7. [Content / Browse](#content--browse)
8. [Trending](#trending)
9. [Recommendations](#recommendations)
10. [Web Radio](#web-radio)
11. [Lyrics](#lyrics)
12. [Labels](#labels)
13. [Homepage](#homepage)
14. [Deprecated / Unsupported](#deprecated--unsupported)

---

## Search

### 1. Autocomplete / Search All
```
__call=autocomplete.get
```
| Param   | Type   | Required | Description          |
|---------|--------|----------|----------------------|
| query   | string | Yes      | Search query string  |

Returns: `albums`, `artists`, `playlists`, `songs`, `shows`, `episodes`, `topquery`

**Example:**
```
GET /api.php?__call=autocomplete.get&query=arijit&_format=json&_marker=0&api_version=4&ctx=web6dot0
```

### 2. Search Songs
```
__call=search.getResults
```
| Param | Type   | Required | Description        |
|-------|--------|----------|--------------------|
| q     | string | Yes      | Search query       |
| p     | string | No       | Page number        |
| n     | string | No       | Number of results  |

Returns: `{ total, start, results: [songs] }`

**Example:**
```
GET /api.php?__call=search.getResults&q=arijit&p=1&n=10&_format=json&_marker=0&api_version=4&ctx=web6dot0
```

### 3. Search Albums
```
__call=search.getAlbumResults
```
| Param | Type   | Required | Description        |
|-------|--------|----------|--------------------|
| q     | string | Yes      | Search query       |
| p     | string | No       | Page number        |
| n     | string | No       | Number of results  |

Returns: `{ total, start, results: [albums] }`

### 4. Search Artists
```
__call=search.getArtistResults
```
| Param | Type   | Required | Description        |
|-------|--------|----------|--------------------|
| q     | string | Yes      | Search query       |
| p     | string | No       | Page number        |
| n     | string | No       | Number of results  |

Returns: `{ total, start, results: [artists] }`

### 5. Search Playlists
```
__call=search.getPlaylistResults
```
| Param | Type   | Required | Description        |
|-------|--------|----------|--------------------|
| q     | string | Yes      | Search query       |
| p     | string | No       | Page number        |
| n     | string | No       | Number of results  |

Returns: `{ total, start, results: [playlists] }`

---

## Songs

### 6. Get Song Details by ID
```
__call=song.getDetails
```
| Param | Type   | Required | Description                    |
|-------|--------|----------|--------------------------------|
| pids  | string | Yes      | Comma-separated song IDs       |

Returns: `{ songs: [song objects] }`

**Example:**
```
GET /api.php?__call=song.getDetails&pids=Qnr40KGD&_format=json&_marker=0&api_version=4&ctx=web6dot0
```

---

## Albums

### 7. Get Album Details by ID
```
__call=content.getAlbumDetails
```
| Param   | Type   | Required | Description |
|---------|--------|----------|-------------|
| albumid | string | Yes      | Album ID    |

Returns: Album object with `songs` array

**Example:**
```
GET /api.php?__call=content.getAlbumDetails&albumid=77370855&_format=json&_marker=0&api_version=4&ctx=web6dot0
```

---

## Artists

### 8. Get Artist Page Details
```
__call=artist.getArtistPageDetails
```
| Param      | Type   | Required | Description                    |
|------------|--------|----------|--------------------------------|
| artistId   | string | Yes      | Artist ID                      |
| n_song     | string | No       | Number of songs to return      |
| n_album    | string | No       | Number of albums to return     |
| category   | string | No       | Sort by (e.g. `popularity`)    |
| sort_order | string | No       | Sort order (`asc` or `desc`)   |

Returns: Artist object with top songs and albums

### 9. Get Artist More Songs
```
__call=artist.getArtistMoreSong
```
| Param      | Type   | Required | Description                   |
|------------|--------|----------|-------------------------------|
| artistId   | string | Yes      | Artist ID                     |
| n_song     | string | No       | Number of songs               |
| category   | string | No       | Sort by                       |
| sort_order | string | No       | Sort order                    |
| p          | string | No       | Page number                   |

### 10. Get Artist More Albums
```
__call=artist.getArtistMoreAlbum
```
| Param      | Type   | Required | Description                   |
|------------|--------|----------|-------------------------------|
| artistId   | string | Yes      | Artist ID                     |
| n_album    | string | No       | Number of albums              |
| category   | string | No       | Sort by                       |
| sort_order | string | No       | Sort order                    |
| p          | string | No       | Page number                   |

---

## Playlists

### 11. Get Playlist Details by ID
```
__call=playlist.getDetails
```
| Param   | Type   | Required | Description                    |
|---------|--------|----------|--------------------------------|
| listid  | string | Yes      | Playlist ID                    |
| p       | string | No       | Page number                    |
| n       | string | No       | Number of songs per page       |

Returns: Playlist object with song list

---

## Web API (Link-based)

### 12. Get by Link (Song / Album / Artist / Playlist / Label)
```
__call=webapi.get
```
| Param     | Type   | Required | Description                                        |
|-----------|--------|----------|----------------------------------------------------|
| token     | string | Yes      | Token extracted from the JioSaavn URL              |
| type      | string | Yes      | One of: `song`, `album`, `artist`, `playlist`, `label` |
| n_song    | string | No       | Number of songs (for artist type)                  |
| n_album   | string | No       | Number of albums (for artist/label type)            |
| n         | string | No       | Number of items (for playlist type)                |
| category  | string | No       | Sort by (for artist type)                          |
| sort_order| string | No       | Sort order (for artist type)                       |

The `token` is the base64-encoded suffix from JioSaavn permalinks.
For example, from `https://www.jiosaavn.com/song/mashooqa/IQYZBUR7cHc`, the token is `IQYZBUR7cHc`.

**Examples:**
```
GET /api.php?__call=webapi.get&token=IQYZBUR7cHc&type=song&_format=json&_marker=0&api_version=4&ctx=web6dot0
GET /api.php?__call=webapi.get&token=iGReVAt5TM8_&type=album&_format=json&_marker=0&api_version=4&ctx=web6dot0
GET /api.php?__call=webapi.get&token=LlRWpHzy3Hk_&type=artist&_format=json&_marker=0&api_version=4&ctx=web6dot0
GET /api.php?__call=webapi.get&token=Iz0pi7nkjUE_&type=playlist&_format=json&_marker=0&api_version=4&ctx=web6dot0
```

---

## Content / Browse

### 13. Get Browse Modules (Radio Stations)
```
__call=content.getBrowseModules
```
| Param     | Type   | Required | Description |
|-----------|--------|----------|-------------|
| (none)    |        |          |             |

Returns: Browse modules including featured radio stations, languages, genres

### 14. Get Homepage Data
```
__call=content.getHomepageData
```
| Param | Type   | Required | Description |
|-------|--------|----------|-------------|
| (none)|        |          |             |

Returns: `new_albums`, `featured_playlists`, `charts`, `genres`, `user_state`, `global_config`

### 15. Get Featured Playlists
```
__call=content.getFeaturedPlaylists
```
| Param    | Type   | Required | Description                  |
|----------|--------|----------|------------------------------|
| language | string | No       | Language filter (e.g. `hindi`) |
| p        | string | No       | Page number                  |
| n        | string | No       | Number of results            |

Returns: `{ data: [playlists], count, last_page }`

### 16. Get Top Searches
```
__call=content.getTopSearches
```
| Param  | Type   | Required | Description |
|--------|--------|----------|-------------|
| (none) |        |          |             |

Returns: Array of top search items (artists, albums, songs)

---

## Trending

### 17. Get Trending (All)
```
__call=content.getTrending
```
Returns all trending content (mixed albums, playlists, songs)

### 18. Get Trending Albums
```
__call=content.getTrending
```
| Param          | Type   | Required | Description               |
|----------------|--------|----------|---------------------------|
| entity_type    | string | Yes      | `album`                   |
| entity_language| string | Yes      | Language (e.g. `hindi`)   |

### 19. Get Trending Playlists
```
__call=content.getTrending
```
| Param          | Type   | Required | Description               |
|----------------|--------|----------|---------------------------|
| entity_type    | string | Yes      | `playlist`                |
| entity_language| string | Yes      | Language (e.g. `hindi`)   |

### 20. Get Trending Songs
```
__call=content.getTrending
```
| Param          | Type   | Required | Description               |
|----------------|--------|----------|---------------------------|
| entity_type    | string | Yes      | `song`                    |
| entity_language| string | Yes      | Language (e.g. `hindi`)   |

---

## Recommendations

### 21. Get Song Recommendations
```
__call=reco.getreco
```
| Param | Type   | Required | Description    |
|-------|--------|----------|----------------|
| pid   | string | Yes      | Song ID (seed) |

Returns: Array of recommended songs

### 22. Get Album Recommendations
```
__call=reco.getAlbumReco
```
| Param   | Type   | Required | Description    |
|---------|--------|----------|----------------|
| albumid | string | Yes      | Album ID (seed)|

Returns: Array of recommended albums

### 23. Get Playlist Recommendations
```
__call=reco.getPlaylistReco
```
| Param   | Type   | Required | Description       |
|---------|--------|----------|-------------------|
| listid  | string | Yes      | Playlist ID (seed)|

Returns: Array of recommended playlists

---

## Web Radio

### 24. Create Entity Station (Radio from songs)
```
__call=webradio.createEntityStation
```
| Param       | Type   | Required | Description                            |
|-------------|--------|----------|----------------------------------------|
| entity_type | string | Yes      | `queue`                                |
| entity_id   | string | Yes      | JSON array of song IDs (e.g. `["Qnr40KGD"]`) |
| ctx         | string | Yes      | `android`                              |

Returns: `{ stationid: "..." }`

### 25. Create Featured Station
```
__call=webradio.createFeaturedStation
```
| Param    | Type   | Required | Description            |
|----------|--------|----------|------------------------|
| name     | string | Yes      | Station name           |
| language | string | Yes      | Language (e.g. `hindi`)|

Returns: `{ stationid: "..." }`

### 26. Get Radio Station Songs
```
__call=webradio.getSong
```
| Param     | Type   | Required | Description              |
|-----------|--------|----------|--------------------------|
| stationid | string | Yes      | Station ID               |
| ctx       | string | Yes      | `android`                |
| k         | string | No       | Number of songs to fetch |
| next      | string | No       | Flag for next songs      |

Returns: Song objects for the radio station

---

## Lyrics

### 27. Get Lyrics
```
__call=lyrics.getLyrics
```
| Param     | Type   | Required | Description              |
|-----------|--------|----------|--------------------------|
| lyrics_id | string | Yes      | Lyrics ID (from song object) |

Returns: Lyrics text (may require authentication)

---

## Labels

### 28. Get Label Details
```
__call=webapi.get
```
| Param   | Type   | Required | Description |
|---------|--------|----------|-------------|
| token   | string | Yes      | Label token |
| type    | string | Yes      | `label`     |
| n_song  | string | No       | Number of songs   |
| n_album | string | No       | Number of albums  |

---

## Homepage

### 29. Get Homepage Data (Legacy)
```
__call=content.getHomepageData
```
Returns the full homepage payload including new albums, featured playlists, charts, genres, and global config.

---

## Deprecated / Unsupported

These endpoints were previously available but now return errors or are deprecated:

| `__call` Value                  | Status           |
|---------------------------------|------------------|
| `radio.getStation`              | Not supported    |
| `content.getRadioStations`      | Not supported    |
| `content.getPodcastDetails`     | Not supported    |
| `content.getTopAlbumsOfTheYear` | Not supported    |
| `search.getAllResults`          | Not supported    |
| `content.getLyrics`             | Not supported (use `lyrics.getLyrics`) |
| `content.getNewAlbums`          | Merged into `content.getHomepageData` |
| `content.getTopCharts`          | Merged into `content.getHomepageData` |

---

## Global Configuration (from Homepage API)

The `content.getHomepageData` response includes a `global_config` object:

| Key                     | Value / Description                                                            |
|-------------------------|--------------------------------------------------------------------------------|
| supported_languages     | `hindi, tamil, telugu, punjabi, marathi, gujarati, bengali, kannada, bhojpuri, malayalam, urdu, haryanvi, rajasthani, odia, assamese` |
| radio_supported_languages | `hindi, tamil, telugu, kannada, punjabi, marathi, malayalam`                 |
| available_bitrates      | `320, 160, 96, 48, 12`                                                        |
| weekly_top_songs_listid | `49` (Dumdaar Hits)                                                            |

---

## CDN / Media URLs

| Purpose          | Base URL                          |
|------------------|-----------------------------------|
| Album art        | `https://c.saavncdn.com/`        |
| Playlist images  | `https://pli.saavncdn.com/`      |
| Editorial images | `https://c.saavncdn.com/editorial/` |
| Preview audio    | `https://preview.saavncdn.com/`  |
| Artist images    | `https://c.saavncdn.com/artists/` |
| Jio Tune preview | `https://jiotunepreview.jio.com/` |
| Stats/Analytics  | `https://stats.jiosaavn.com/`     |

---

## API Domains (from CSP headers)

| Domain                          | Purpose              |
|---------------------------------|----------------------|
| `api1.jiosaavn.com`             | Production API       |
| `qa-api.jiosaavn.com`           | QA / Testing API     |
| `staging-api.jiosaavn.com`      | Staging API          |
| `stats.jiosaavn.com`            | Analytics            |
| `stats-stg.jiosaavn.com`        | Staging Analytics    |
| `ws.jiosaavn.com` (wss://)      | WebSocket            |
| `wsstaging.jiosaavn.com` (wss://)| Staging WebSocket   |

---

## Complete `__call` Values Summary

| #  | `__call` Value                       | Category        | Description                          |
|----|--------------------------------------|-----------------|--------------------------------------|
| 1  | `autocomplete.get`                   | Search          | Search all types (autocomplete)      |
| 2  | `search.getResults`                  | Search          | Search songs                         |
| 3  | `search.getAlbumResults`             | Search          | Search albums                        |
| 4  | `search.getArtistResults`            | Search          | Search artists                       |
| 5  | `search.getPlaylistResults`          | Search          | Search playlists                     |
| 6  | `song.getDetails`                    | Songs           | Get song details by ID               |
| 7  | `content.getAlbumDetails`            | Albums          | Get album details by ID              |
| 8  | `artist.getArtistPageDetails`        | Artists         | Get artist page details              |
| 9  | `artist.getArtistMoreSong`           | Artists         | Get more artist songs                |
| 10 | `artist.getArtistMoreAlbum`          | Artists         | Get more artist albums               |
| 11 | `playlist.getDetails`                | Playlists       | Get playlist details by ID           |
| 12 | `webapi.get`                         | Web API         | Get by link (song/album/artist/playlist/label) |
| 13 | `content.getBrowseModules`           | Content         | Get browse modules & radio stations  |
| 14 | `content.getHomepageData`            | Content         | Get full homepage data               |
| 15 | `content.getFeaturedPlaylists`       | Content         | Get featured playlists               |
| 16 | `content.getTopSearches`             | Content         | Get top search items                 |
| 17 | `content.getTrending`                | Content         | Get trending content                 |
| 18 | `reco.getreco`                       | Recommendations | Get song recommendations            |
| 19 | `reco.getAlbumReco`                  | Recommendations | Get album recommendations           |
| 20 | `reco.getPlaylistReco`               | Recommendations | Get playlist recommendations        |
| 21 | `webradio.createEntityStation`       | Web Radio       | Create radio from song queue         |
| 22 | `webradio.createFeaturedStation`     | Web Radio       | Create featured radio station        |
| 23 | `webradio.getSong`                   | Web Radio       | Get radio station songs              |
| 24 | `lyrics.getLyrics`                   | Lyrics          | Get song lyrics                      |
