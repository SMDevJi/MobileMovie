import MovieCard from "@/components/MovieCard";
import SearchBar from "@/components/SearchBar";
import TrendingCard from "@/components/TrendingCard";
import { icons } from "@/constants/icons";
import { images } from "@/constants/images";
import { fetchMovies, fetchTrendingMovies } from "@/services/api";
import useFetch from "@/services/useFetch";
import { Link, useRouter } from "expo-router";
import { useEffect } from "react";
import { ActivityIndicator, FlatList, Image, ScrollView, Text, View } from "react-native";

export default function Index() {
  const router = useRouter()


  const {
    data: trendingMovies,
    loading: trendingLoading,
    error: trendingError
  } = useFetch(fetchTrendingMovies)

  const {
    data: movies,
    loading,
    error
  } = useFetch(() => fetchMovies({ query: '' }))


  // useEffect(() => {
  //   console.log(movies, loading, error)
  // }, [movies, loading, error])

  return (
    <View className="flex-1 bg-primary">
      <Image source={images.bg} className="absolute w-full
      z-0 " />

      <ScrollView className="flex-1 px-5"
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{
          minHeight: "100%", paddingBottom: 10
        }}
      >
        <Image source={icons.logo} className="w-12 h-10
        mt-20 mb-5 mx-auto" />


        {loading || trendingLoading ? (
          <ActivityIndicator
            size='large'
            color='#0000ff'
            className="mt-10 self-center"
          />
        ) : error || trendingError ? (
          <Text
            className="text-red-500 px-5 my-3 text-center"
          >
            Error: {String(error?.message || trendingError?.message || error)}
          </Text>
        ) : (
          <View className="flex-1 mt-5">
            <SearchBar
              onPress={() => router.push("/search")}
              placeholder="Search for a movie"
            />


            {trendingMovies && (
              <View className="mt-10">
                <Text className="text-lg text-white font-bold mb-3">Trending Movies</Text>

                <FlatList
                  horizontal
                  showsHorizontalScrollIndicator={false}
                  ItemSeparatorComponent={() =>
                    <View className="w-4" />
                  }
                  className="mb-4 mt-3"
                  data={trendingMovies}
                  renderItem={({ item, index }) => (
                    <TrendingCard
                      movie={item} index={index}
                    />
                  )}
                  keyExtractor={
                    (item) => item.id.toString()
                  }
                />
              </View>
            )}

            <>
              <Text className="text-lg text-white font-bold
            mt-5 mb-3">Latest Movies</Text>


              <FlatList
                data={movies}
                renderItem={({ item }) => (
                  <MovieCard
                    {...item}
                  />
                )}
                keyExtractor={
                  (item) => item.id.toString()
                }

                numColumns={3}

                columnWrapperStyle={{
                  justifyContent: 'flex-start',
                  gap: 20,
                  paddingRight: 5,
                  marginBottom: 10
                }}

                className="mt-2 pb-32"
                scrollEnabled={false}
              />
            </>
          </View>
        )}


      </ScrollView>
    </View>
  );
}
