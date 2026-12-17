/**
 * Search Module - Handles location search using Nominatim API
 */

const Search = (() => {
    let isLoading = false;
    let onSearchResult = null;

    async function search(query) {
        if (!query || query.trim() === '') {
            return null;
        }

        if (isLoading) {
            return null;
        }

        isLoading = true;

        try {
            const response = await fetch(
                `https://nominatim.openstreetmap.org/search?format=json&q=${encodeURIComponent(query.trim())}&limit=1&addressdetails=1`,
                {
                    headers: {
                        'Accept-Language': 'en'
                    }
                }
            );

            if (!response.ok) {
                throw new Error(`Search failed: ${response.status}`);
            }

            const data = await response.json();

            if (data.length > 0) {
                const result = data[0];
                const location = {
                    lat: parseFloat(result.lat),
                    lng: parseFloat(result.lon),
                    displayName: result.display_name,
                    name: result.display_name.split(',')[0],
                    type: result.type,
                    category: result.category
                };

                if (onSearchResult) {
                    onSearchResult(location);
                }

                return location;
            }

            return null;
        } catch (error) {
            console.error('Search error:', error);
            return null;
        } finally {
            isLoading = false;
        }
    }

    function isSearching() {
        return isLoading;
    }

    function setResultCallback(callback) {
        onSearchResult = callback;
    }

    return {
        search,
        isSearching,
        setResultCallback
    };
})();
