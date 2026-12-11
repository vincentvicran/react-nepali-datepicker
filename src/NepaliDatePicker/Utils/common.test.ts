import { getNumberOfDaysInBSMonth } from "./common"

const monthLengths = (year: number) =>
    Array.from({ length: 12 }, (_, index) => getNumberOfDaysInBSMonth({ year, month: index + 1 }))

describe("getNumberOfDaysInBSMonth", () => {
    it("returns the published month lengths for 2082 BS", () => {
        expect(monthLengths(2082)).toEqual([31, 31, 32, 31, 31, 31, 30, 29, 30, 29, 30, 30])
    })

    it("returns the published month lengths for 2083 BS", () => {
        expect(monthLengths(2083)).toEqual([31, 31, 32, 31, 31, 31, 30, 29, 30, 29, 30, 30])
    })

    it("keeps the existing month lengths for 2081 BS", () => {
        expect(monthLengths(2081)).toEqual([31, 32, 31, 32, 31, 30, 30, 30, 29, 30, 29, 31])
    })
})
