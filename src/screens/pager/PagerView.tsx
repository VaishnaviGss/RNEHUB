import { Button, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import React, { useEffect, useMemo, useRef } from "react";
import PagerView, { usePagerView } from "react-native-pager-view";

const PagerViewScreen = () => {
  const pagerRef = useRef<PagerView>(null);
  const { AnimatedPagerView, ref, ...rest } = usePagerView({ pagesAmount: 10 });
  useEffect(() => {
    console.log("rest.pages: ", rest.pages);
    console.log("rest properties: " , rest)
  }, []);
  return (
    // <PagerView
    //   className="flex-1"
    //   style={{ flex: 1 }}
    //   initialPage={0}
    //   orientation={"horizontal"}
    //   onPageScroll={() => console.log("scrolling")}
    //   scrollEnabled
    //   onPageSelected={(e) => console.log("Page; ", e.nativeEvent.position)}
    //   ref={pagerRef}
    // >
    //   <View
    //     className="justify-center items-center bg-black mx-10 my-10 rounded-lg"
    //     key="0"
    //   >
    //     <Text className="text-white text-2xl font-bold">Page 1</Text>
    //     <Button title="clicked" onPress={() => pagerRef.current?.setPage(3)} />
    //   </View>
    //   <View
    //     className="justify-center items-center bg-black mx-10 my-10 rounded-lg"
    //     key="1"
    //   >
    //     <Text className="text-white text-2xl font-bold">Page 2</Text>
    //   </View>
    //   <View
    //     className="justify-center items-center bg-black mx-10 my-10 rounded-lg"
    //     key="2"
    //   >
    //     <Text className="text-white text-2xl font-bold">Page 3</Text>
    //   </View>
    //   <View
    //     className="justify-center items-center bg-black mx-10 my-10 rounded-lg"
    //     key="3"
    //   >
    //     <Text className="text-white text-2xl font-bold">Page 4</Text>
    //   </View>
    // </PagerView>
    <AnimatedPagerView
      style={{ flex: 1 }}
      testID="pager-view"
      ref={ref}
      initialPage={0}
      layoutDirection="ltr"
      overdrag={rest.overdragEnabled}
      scrollEnabled={rest.scrollEnabled}
      onPageScroll={rest.onPageScroll}
      onPageSelected={rest.onPageSelected}
      onPageScrollStateChanged={rest.onPageScrollStateChanged}
      pageMargin={10}
      orientation="horizontal"
    >
      {useMemo(
        () =>
          rest.pages.map((_, index) => (
            <View
              testID="pager-view-content"
              key={index}
              style={{
                flex: 1,
                backgroundColor: "#fdc08e",
                alignItems: "center",
                padding: 20,
              }}
              collapsable={false}
            >
              <Text testID={`pageNumber${index}`}>
                {`page number ${index}`}
              </Text>
            </View>
          )),
        [rest.pages]
      )}
    </AnimatedPagerView>
  );
};
export default PagerViewScreen;
