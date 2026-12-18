import XCTest
@testable import Taskdesk

/// The folded done card's line (`DoneCard.headline`): nested emphasis loses every mark, names keep their underscores.
/// The same cases as web/headline.test.ts and Android's DockTest (#4631).
final class HeadlineTests: XCTestCase {
    @MainActor func testNestedEmphasisLosesEveryMark() {
        XCTAssertEqual(DoneCard.headline("__a _b_ c__"), "a b c")
        XCTAssertEqual(DoneCard.headline("_a __b__ c_"), "a b c")
        XCTAssertEqual(DoneCard.headline("Fixed __very _important_ thing__ today. More."), "Fixed very important thing today.")
    }

    @MainActor func testNamesKeepTheirUnderscores() {
        XCTAssertEqual(DoneCard.headline("__fixed parse_date in my_config.py__"), "fixed parse_date in my_config.py")
        XCTAssertEqual(DoneCard.headline("Set MAX_RETRIES and __init__ in my_config.py"), "Set MAX_RETRIES and init in my_config.py")
    }
}
