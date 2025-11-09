# TỔNG QUAN API VÀ FLOW CỦA MANAGER

## Mục lục

1. [Authentication](#1-authentication)
2. [Parking Management](#2-parking-management)
3. [Business Profile Management](#3-business-profile-management)
4. [Booking Management](#4-booking-management)
5. [Chart & Statistics](#5-chart--statistics)
6. [Floor Management](#6-floor-management)
7. [Manager Account Management](#7-manager-account-management)
8. [Keeper Account Management](#8-keeper-account-management)
9. [Parking Price Management](#9-parking-price-management)
10. [Parking Has Price Management](#10-parking-has-price-management)
11. [Parking Slot Management](#11-parking-slot-management)
12. [Parking Spot Image Management](#12-parking-spot-image-management)
13. [Timeline Management](#13-timeline-management)
14. [Wallet Management](#14-wallet-management)
15. [Transaction Management](#15-transaction-management)
16. [VNPay Management](#16-vnpay-management)
17. [Upload Image Management](#17-upload-image-management)
18. [Device Token Management](#18-device-token-management)
19. [Manager Censorship](#19-manager-censorship)
20. [Các Flow Chính](#các-flow-chính)
21. [SignalR Events](#signalr-events)

---

## 1. Authentication

### Controller: `BusinessManagerAuthenticationController`

- **Route**: `api/business-manager-authentication`
- **Authorization**: Không yêu cầu (cho đăng nhập và đăng ký)

### Endpoints

#### POST `/`

**Tên**: ManagerLogin

**Mô tả**: API đăng nhập cho Manager

**Request Body**:

```json
{
  "email": "string",
  "password": "string"
}
```

**Response**: `ServiceResponse<AuthResponse>`

**Status Codes**:

- 200: Thành công
- 500: Internal server error

#### POST `/register`

**Tên**: CreateNewBusinessManagerAccount

**Mô tả**: Đăng ký tài khoản Manager mới

**Request Body**: `RegisterBusinessAccountCommand`

**Response**: `ServiceResponse<int>`

**SignalR Event**: `LoadRequestRegisterCensorshipManagerAccounts`

**Status Codes**:

- 201: Created
- 400: Bad Request
- 500: Internal server error

---

## 2. Parking Management

### Controller: `ParkingManagementController`

- **Route**: `api/parkings`
- **Authorization**: `[Authorize(Roles = "Manager")]` (một số endpoint cho phép Admin, Keeper)

### Endpoints

#### POST `/parking`

**Tên**: CreateNewParking

**Mô tả**: Tạo bãi đỗ xe mới

**Request Body**: `CreateNewParkingCommand`

**Response**: `ServiceResponse<int>`

**SignalR Event**: `LoadParkingInAdmin`

**Status Codes**:

- 201: Created
- 400: Bad Request
- 500: Internal server error

#### PUT `/parking/location/{parkingId}`

**Tên**: UpdateLocationOfParking

**Mô tả**: Cập nhật vị trí của bãi đỗ xe

**Path Parameters**:

- `parkingId` (int): ID của bãi đỗ xe

**Request Body**: `UpdateLocationCommand`

**Response**: `ServiceResponse<string>`

**SignalR Event**: `LoadParkingInAdmin`

**Status Codes**:

- 204: No Content
- 400: Bad Request
- 500: Internal server error

#### DELETE `/parking/{parkingId}`

**Tên**: DisableOrEnableParking

**Mô tả**: Vô hiệu hóa hoặc kích hoạt bãi đỗ xe

**Path Parameters**:

- `parkingId` (int): ID của bãi đỗ xe

**Response**: `ServiceResponse<string>`

**SignalR Event**: `LoadParkingInAdmin`

**Status Codes**:

- 204: No Content
- 400: Bad Request
- 500: Internal server error

#### PUT `/parking/{parkingId}`

**Tên**: UpdateParking

**Mô tả**: Cập nhật thông tin bãi đỗ xe

**Path Parameters**:

- `parkingId` (int): ID của bãi đỗ xe

**Request Body**: `UpdateParkingCommand`

**Response**: `ServiceResponse<string>`

**SignalR Event**: `LoadParkingInAdmin`

**Status Codes**:

- 204: No Content
- 400: Bad Request
- 500: Internal server error

#### PUT `/parking/full/{parkingId}`

**Tên**: UpdateStatusFullOfParking

**Mô tả**: Cập nhật trạng thái đầy của bãi đỗ xe

**Path Parameters**:

- `parkingId` (int): ID của bãi đỗ xe

**Authorization**: `[Authorize(Roles = "Manager,Keeper")]`

**Response**: `ServiceResponse<string>`

**SignalR Event**: `LoadParkingInAdmin`

**Status Codes**:

- 204: No Content
- 400: Bad Request
- 500: Internal server error

#### GET `/`

**Tên**: GetListParkingByManagerId

**Mô tả**: Lấy danh sách bãi đỗ xe theo Manager ID

**Query Parameters**:

- `managerId` (int): ID của Manager
- `pageNo` (int): Số trang
- `pageSize` (int): Kích thước trang

**Authorization**: `[Authorize(Roles = "Manager,Admin")]`

**Response**: `ServiceResponse<IEnumerable<GetListParkingByManagerIdResponse>>`

**Status Codes**:

- 200: OK
- 404: Not Found
- 500: Internal server error

#### GET `/{parkingId}`

**Tên**: GetParkingById

**Mô tả**: Lấy thông tin chi tiết bãi đỗ xe theo ID

**Path Parameters**:

- `parkingId` (int): ID của bãi đỗ xe

**Authorization**: `[Authorize(Roles = "Manager,Admin")]`

**Response**: `ServiceResponse<GetParkingByIdResponse>`

**Status Codes**:

- 200: OK
- 404: Not Found
- 500: Internal server error

#### GET `/parking-price/{parkingPriceId}`

**Tên**: GetParkingByParkingPriceId

**Mô tả**: Lấy danh sách bãi đỗ xe theo Parking Price ID

**Path Parameters**:

- `parkingPriceId` (int): ID của Parking Price

**Response**: `ServiceResponse<IEnumerable<GetListParkingByParkingPriceIdResponse>>`

**Status Codes**:

- 200: OK
- 404: Not Found
- 500: Internal server error

#### GET `/scheduled-history-disable-parking`

**Tên**: GetDisableParking

**Mô tả**: Lấy lịch sử đã lên lịch vô hiệu hóa bãi đỗ xe

**Query Parameters**:

- `parkingId` (int): ID của bãi đỗ xe

**Response**: `ServiceResponse<IEnumerable<Job>>`

**Status Codes**:

- 200: OK
- 500: Internal server error

#### GET `/successed-history-disable-parking`

**Tên**: GetSuccessedDisableParking

**Mô tả**: Lấy lịch sử đã vô hiệu hóa bãi đỗ xe thành công

**Query Parameters**:

- `parkingId` (int): ID của bãi đỗ xe

**Response**: `ServiceResponse<IEnumerable<Job>>`

**Status Codes**:

- 200: OK
- 500: Internal server error

#### PUT `/enable-disable-parking-at-date`

**Tên**: EnableDisableParking

**Mô tả**: Kích hoạt bãi đỗ xe tại ngày cụ thể

**Request Body**: `EnableParkingAtDateCommand`

**Response**: `ServiceResponse<string>`

**Status Codes**:

- 200: OK
- 500: Internal server error

#### PUT `/disable-parking-by-date`

**Tên**: DisableByDate

**Mô tả**: Vô hiệu hóa bãi đỗ xe theo ngày

**Request Body**: `DisableParkingByDateCommand`

**Response**: `ServiceResponse<string>`

**Status Codes**:

- 204: No Content
- 500: Internal server error

#### DELETE `/cancel-disable-scheduled-parking`

**Tên**: CancelDisableScheduledParking

**Mô tả**: Hủy lịch vô hiệu hóa bãi đỗ xe đã lên lịch

**Request Body**: `CancelDisableScheduledParkingCommand`

**Response**: `ServiceResponse<string>`

**Status Codes**:

- 204: No Content
- 500: Internal server error

#### PUT `/disable-parking-by-date-time`

**Tên**: DisableByDateTime

**Mô tả**: Vô hiệu hóa bãi đỗ xe theo ngày và giờ

**Request Body**: `DisableParkingAtCurrentTimeCommand`

**Response**: `ServiceResponse<string>`

**Status Codes**:

- 204: No Content
- 500: Internal server error

#### PUT `/parkings/enable-disable-parking`

**Tên**: EnableDisableParkingGeneral

**Mô tả**: Kích hoạt hoặc vô hiệu hóa bãi đỗ xe (tổng quát)

**Request Body**: `EnableDisableParkingCommand`

**Response**: `ServiceResponse<string>`

**Status Codes**:

- 200: OK
- 400: Bad Request
- 500: Internal server error

---

## 3. Business Profile Management

### Controller: `BusinessProfileController`

- **Route**: `api/business-profile`
- **Authorization**: `[Authorize(Roles = "Manager")]` (một số endpoint cho phép Admin)

### Endpoints

#### POST `/`

**Tên**: CreateNewBusinessProfile

**Mô tả**: Tạo Business Profile mới

**Request Body**: `CreateNewBusinessProfileCommand`

**Response**: `ServiceResponse<int>`

**SignalR Event**: `LoadBusinessProfileInAdmin`

**Status Codes**:

- 201: Created
- 400: Bad Request
- 500: Internal server error

#### GET `/user/{userId}/business-profile`

**Tên**: GetBusinessProfileByUserId

**Mô tả**: Lấy Business Profile theo User ID

**Path Parameters**:

- `userId` (int): ID của User

**Response**: `ServiceResponse<GetBusinessProfileResponse>`

**Status Codes**:

- 200: OK
- 404: Not Found
- 500: Internal server error

#### GET `/business-profile/{managerId}`

**Tên**: GetInforOfBusinessByManagerId

**Mô tả**: Lấy thông tin Business theo Manager ID

**Path Parameters**:

- `managerId` (int): ID của Manager

**Authorization**: `[Authorize(Roles = "Manager,Admin")]`

**Response**: `ServiceResponse<GetInforOfBusinessByManagerIdResponse>`

**Status Codes**:

- 200: OK
- 404: Not Found
- 500: Internal server error

---

## 4. Booking Management

### Controller: `BookingManagementController`

- **Route**: `api/booking-management`

### Endpoints

#### GET `/request/{managerId}`

**Tên**: GetListBookingByManagerId

**Mô tả**: Lấy danh sách Booking theo Manager ID

**Query Parameters**:

- `pageNo` (int): Số trang
- `pageSize` (int): Kích thước trang
- `managerId` (int): ID của Manager (path parameter)

**Response**: `ServiceResponse<IEnumerable<GetListBookingByManagerIdResponse>>`

**Status Codes**:

- 200: OK
- 404: Not Found
- 500: Internal server error

#### GET `/{bookingId}`

**Tên**: GetBookingById

**Mô tả**: Lấy thông tin chi tiết Booking theo ID

**Path Parameters**:

- `bookingId` (int): ID của Booking

**Response**: `ServiceResponse<GetBookingByIdResponse>`

**Status Codes**:

- 200: OK
- 404: Not Found
- 500: Internal server error

#### POST `/approve-booking`

**Tên**: ApproveBooking

**Mô tả**: Duyệt Booking

**Request Body**: `ApproveBookingCommand`

**Response**: `ServiceResponse<string>`

**Status Codes**:

- 200: OK
- 500: Internal server error

#### PUT `/check-out`

**Tên**: CheckOut

**Mô tả**: Check out Booking

**Request Body**: `CheckOutCommand`

**Response**: `ServiceResponse<string>`

**SignalR Event**: `LoadHistoryInManager`

**Status Codes**:

- 204: No Content
- 500: Internal server error

#### PUT `/done`

**Tên**: Done

**Mô tả**: Đánh dấu Booking hoàn thành

**Request Body**: `DoneCommand`

**Response**: `ServiceResponse<string>`

**Status Codes**:

- 204: No Content
- 500: Internal server error

#### GET `/parkings/{parkingId}`

**Tên**: GetAllBookingByParkingId

**Mô tả**: Lấy danh sách tất cả Booking theo Parking ID

**Path Parameters**:

- `parkingId` (int): ID của Parking

**Query Parameters**:

- `pageNo` (int): Số trang
- `pageSize` (int): Kích thước trang

**Response**: `ServiceResponse<IEnumerable<GetAllBookingByParkingIdResponse>>`

**Status Codes**:

- 200: OK
- 404: Not Found
- 500: Internal server error

---

## 5. Chart & Statistics

### Controller: `ChartController`

- **Route**: `api/chart`

### Endpoints

#### GET `/pie/done-cancel-booking`

**Tên**: GetNumberOfDoneAndCancelBooking

**Mô tả**: Lấy số lượng Booking đã hoàn thành và đã hủy (biểu đồ tròn)

**Query Parameters**:

- `managerId` (int): ID của Manager

**Response**: `ServiceResponse<GetNumberOfDoneAndCancelBookingRes>`

**Status Codes**:

- 200: OK
- 404: Not Found
- 500: Internal server error

#### GET `/pie/parkings/{parkingId}/done-cancel-booking`

**Tên**: GetNumberOfDoneAndCancelBookingByParkingId

**Mô tả**: Lấy số lượng Booking đã hoàn thành và đã hủy theo Parking ID (biểu đồ tròn)

**Path Parameters**:

- `parkingId` (int): ID của Parking

**Response**: `ServiceResponse<GetNumberOfDoneAndCancelBookingByParkingIdRes>`

**Status Codes**:

- 200: OK
- 404: Not Found
- 500: Internal server error

#### GET `/line/month-or-week-revenue`

**Tên**: GetRevenueManagerId

**Mô tả**: Lấy doanh thu theo tháng hoặc tuần theo Manager ID (biểu đồ đường)

**Query Parameters**:

- `managerId` (int): ID của Manager
- `week` (string, optional): Tuần
- `month` (string, optional): Tháng

**Response**: `ServiceResponse<IEnumerable<GetRevenueManagerIdResponse>>`

**Status Codes**:

- 200: OK
- 404: Not Found
- 500: Internal server error

#### GET `/line/parkings/{parkingId}/month-or-week-revenue`

**Tên**: GetRevenueByParkingId

**Mô tả**: Lấy doanh thu theo tháng hoặc tuần theo Parking ID (biểu đồ đường)

**Path Parameters**:

- `parkingId` (int): ID của Parking

**Query Parameters**:

- `week` (string, optional): Tuần
- `month` (string, optional): Tháng

**Response**: `ServiceResponse<IEnumerable<GetRevenueByParkingIdResponse>>`

**Status Codes**:

- 200: OK
- 404: Not Found
- 500: Internal server error

#### GET `/card/statistic-card`

**Tên**: GetStatisticBaseOnCardManagerId

**Mô tả**: Lấy thống kê dựa trên card theo Manager ID

**Query Parameters**:

- `managerId` (int): ID của Manager

**Response**: `ServiceResponse<GetStatisticBaseOnCardResponse>`

**Status Codes**:

- 200: OK
- 404: Not Found
- 500: Internal server error

#### GET `/card/parkings/{parkingId}/statistic-card`

**Tên**: GetStatisticBaseOnCardByParkingId

**Mô tả**: Lấy thống kê dựa trên card theo Parking ID

**Path Parameters**:

- `parkingId` (int): ID của Parking

**Response**: `ServiceResponse<GetStatisticBaseOnCardByParkingIdResponse>`

**Status Codes**:

- 200: OK
- 404: Not Found
- 500: Internal server error

---

## 6. Floor Management

### Controller: `FloorController`

- **Route**: `api/floors`
- **Authorization**: `[Authorize(Roles = "Manager")]` (một số endpoint cho phép Customer)

### Endpoints

#### GET `/`

**Tên**: GetListFloor

**Mô tả**: Lấy danh sách tất cả Floor

**Query Parameters**:

- `pageNo` (int): Số trang
- `pageSize` (int): Kích thước trang

**Response**: `ServiceResponse<IEnumerable<GetListFloorResponse>>`

**Status Codes**:

- 200: OK
- 404: Not Found
- 500: Internal server error

#### GET `/parking/{parkingId}`

**Tên**: GetListFloorByParkingId

**Mô tả**: Lấy danh sách Floor theo Parking ID

**Path Parameters**:

- `parkingId` (int): ID của Parking

**Authorization**: `[Authorize(Roles = "Manager,Customer")]`

**Response**: `ServiceResponse<IEnumerable<GetListFloorByParkingIdResponse>>`

**Status Codes**:

- 200: OK
- 404: Not Found
- 500: Internal server error

#### POST `/floor`

**Tên**: CreateNewFloor

**Mô tả**: Tạo Floor mới

**Request Body**: `CreateNewFloorCommand`

**Response**: `ServiceResponse<int>`

**SignalR Event**: `LoadFloorInManager`

**Status Codes**:

- 201: Created
- 400: Bad Request
- 500: Internal server error

#### PUT `/floor/{floorId}`

**Tên**: UpdateFloor

**Mô tả**: Cập nhật thông tin Floor

**Path Parameters**:

- `floorId` (int): ID của Floor

**Request Body**: `UpdateFloorCommand`

**Response**: `ServiceResponse<string>`

**SignalR Event**: `LoadFloorInManager`

**Status Codes**:

- 204: No Content
- 400: Bad Request
- 500: Internal server error

#### DELETE `/floor/{floorId}`

**Tên**: DisableOrEnableFloor

**Mô tả**: Vô hiệu hóa hoặc kích hoạt Floor

**Path Parameters**:

- `floorId` (int): ID của Floor

**Response**: `ServiceResponse<string>`

**SignalR Event**: `LoadFloorInManager`

**Status Codes**:

- 204: No Content
- 400: Bad Request
- 500: Internal server error

---

## 7. Manager Account Management

### Controller: `ManagerAccountManagementController`

- **Route**: `api/my-manager-account`
- **Authorization**: `[Authorize(Roles = "Manager,Keeper")]`

### Endpoints

#### PUT `/{managerId}`

**Tên**: UpdatePasswordByManagerId

**Mô tả**: Cập nhật mật khẩu theo Manager ID

**Path Parameters**:

- `managerId` (int): ID của Manager

**Request Body**: `UpdatePasswordByManagerIdCommand`

**Response**: `ServiceResponse<string>`

**Status Codes**:

- 204: No Content
- 400: Bad Request
- 500: Internal server error

---

## 8. Keeper Account Management

### Controller: `KeeperAccountManagementController`

- **Route**: `api/keeper-account-management`
- **Authorization**: `[Authorize(Roles = "Manager")]` (một số endpoint cho phép Keeper)

### Endpoints

#### POST `/register`

**Tên**: CreateNewKeeperAccount

**Mô tả**: Tạo tài khoản Keeper mới

**Request Body**: `CreateNewAccountForKeeperCommand`

**Response**: `ServiceResponse<int>`

**SignalR Event**: `LoadKeeperAccounts`

**Status Codes**:

- 201: Created
- 400: Bad Request
- 500: Internal server error

#### GET `/`

**Tên**: GetListKeeperAccount

**Mô tả**: Lấy danh sách tài khoản Keeper

**Query Parameters**:

- `pageNo` (int): Số trang
- `pageSize` (int): Kích thước trang
- `managerId` (int): ID của Manager

**Response**: `ServiceResponse<IEnumerable<GetListKeeperByManagerIdResponse>>`

**Status Codes**:

- 200: OK
- 404: Not Found
- 500: Internal server error

#### DELETE `/{keeperId}`

**Tên**: DisableOrEnableKeeperAccount

**Mô tả**: Vô hiệu hóa hoặc kích hoạt tài khoản Keeper

**Path Parameters**:

- `keeperId` (int): ID của Keeper

**Response**: `ServiceResponse<string>`

**SignalR Event**: `LoadKeeperAccounts`

**Status Codes**:

- 204: No Content
- 400: Bad Request
- 500: Internal server error

#### GET `/{userId}`

**Tên**: GetAccountById

**Mô tả**: Lấy thông tin chi tiết tài khoản Keeper theo User ID

**Path Parameters**:

- `userId` (int): ID của User

**Authorization**: `[Authorize(Roles = "Manager,Keeper")]`

**Response**: `ServiceResponse<GetKeeperByIdResponse>`

**Status Codes**:

- 200: OK
- 404: Not Found
- 500: Internal server error

---

## 9. Parking Price Management

### Controller: `ParkingPriceController`

- **Route**: `api/parking-price`
- **Authorization**: `[Authorize(Roles = "Manager")]`

### Endpoints

#### POST `/create`

**Tên**: CreateParkingPrice

**Mô tả**: Tạo Parking Price mới

**Request Body**: `CreateParkingPriceCommand`

**Response**: `ServiceResponse<int>`

**SignalR Event**: `LoadParkingPrice`

**Status Codes**:

- 201: Created
- 400: Bad Request
- 500: Internal server error

#### PUT `/disable-or-enable-parking-price`

**Tên**: DisableOrEnableParkingPrice

**Mô tả**: Vô hiệu hóa hoặc kích hoạt Parking Price

**Request Body**: `DisableOrEnableParkingPriceCommand`

**Response**: `ServiceResponse<string>`

**SignalR Event**: `LoadParkingPrice`

**Status Codes**:

- 204: No Content
- 400: Bad Request
- 500: Internal server error

#### GET `/`

**Tên**: GetAllParkingPrice

**Mô tả**: Lấy danh sách tất cả Parking Price

**Query Parameters**: `GetAllParkingPriceQuery`

**Response**: `ServiceResponse<GetAllParkingPriceQueryResponse>`

**Status Codes**:

- 200: OK
- 500: Internal server error

---

## 10. Parking Has Price Management

### Controller: `ParkingHasPriceController`

- **Route**: `api/parkingHasPrice`
- **Authorization**: `[Authorize(Roles = "Manager")]`

### Endpoints

#### GET `/getlistparkinghasprice`

**Tên**: GetListParkingHasPrice

**Mô tả**: Lấy danh sách Parking Has Price với phân trang

**Query Parameters**:

- `ParkingId` (int): ID của Parking
- `PageNo` (int): Số trang
- `PageSize` (int): Kích thước trang

**Response**: `ServiceResponse<IEnumerable<GetListParkingHasPriceWithPaginationResponse>>`

**Status Codes**:

- 200: OK
- 500: Internal server error

#### GET `/detail/{id}`

**Tên**: GetDetailParkingHasPrice

**Mô tả**: Lấy chi tiết Parking Has Price theo ID

**Path Parameters**:

- `id` (int): ID của Parking Has Price

**Response**: `ServiceResponse<GetParkingHasPriceDetailWithPaginationResponse>`

**Status Codes**:

- 200: OK
- 500: Internal server error

#### POST `/`

**Tên**: CreateParkingHasPrice

**Mô tả**: Tạo Parking Has Price mới

**Request Body**: `CreateParkingHasPriceCommand`

**Response**: `ServiceResponse<int>`

**SignalR Event**: `LoadParkingHasPrice`

**Status Codes**:

- 201: Created
- 400: Bad Request
- 500: Internal server error

#### DELETE `/`

**Tên**: DeleteParkingHasPrice

**Mô tả**: Xóa Parking Has Price

**Query Parameters**:

- `id` (int): ID của Parking Has Price

**Response**: `ServiceResponse<string>`

**SignalR Event**: `LoadParkingHasPrice`

**Status Codes**:

- 204: No Content
- 400: Bad Request
- 500: Internal server error

#### DELETE `/v2/{parkingId}/{parkingPriceId}`

**Tên**: DeleteParkingHasPriceV2

**Mô tả**: Xóa Parking Has Price (version 2)

**Path Parameters**:

- `parkingId` (int): ID của Parking
- `parkingPriceId` (int): ID của Parking Price

**Response**: `ServiceResponse<string>`

**SignalR Event**: `LoadParkingHasPrice`

**Status Codes**:

- 204: No Content
- 400: Bad Request
- 500: Internal server error

#### PUT `/`

**Tên**: UpdateParkingHasPrice

**Mô tả**: Cập nhật Parking Has Price

**Request Body**: `UpdateParkingHasPriceCommand`

**Response**: `ServiceResponse<string>`

**SignalR Event**: `LoadParkingHasPrice`

**Status Codes**:

- 204: No Content
- 400: Bad Request
- 500: Internal server error

---

## 11. Parking Slot Management

### Controller: `ParkingSlotController`

- **Route**: `api/parkingSlot`

### Endpoints

#### GET `/floor/{floorId}`

**Tên**: GetListParkingSlotByFloorId

**Mô tả**: Lấy danh sách Parking Slot theo Floor ID

**Path Parameters**:

- `floorId` (int): ID của Floor

**Response**: `ServiceResponse<GetListParkingSlotByFloorIdResponse>`

**Status Codes**:

- 200: OK
- 404: Not Found
- 500: Internal server error

#### POST `/create`

**Tên**: Create

**Mô tả**: Tạo Parking Slot mới

**Request Body**: `CreateParkingSlotsCommand`

**Response**: `ServiceResponse<int>`

**SignalR Event**: `LoadParkingSlot`

**Status Codes**:

- 201: Created
- 500: Internal server error

#### PUT `/`

**Tên**: UpdateParkingSlot

**Mô tả**: Cập nhật Parking Slot

**Request Body**: `UpdateParkingSlotsCommand`

**Authorization**: `[Authorize(Roles = "Manager")]`

**Response**: `ServiceResponse<string>`

**SignalR Event**: `LoadParkingSlot`

**Status Codes**:

- 204: No Content
- 400: Bad Request
- 500: Internal server error

---

## 12. Parking Spot Image Management

### Controller: `ParkingSpotImageController`

- **Route**: `api/parking-spot-image`
- **Authorization**: `[Authorize(Roles = "Manager")]` (một số endpoint cho phép Customer, Keeper, Admin)

### Endpoints

#### POST `/`

**Tên**: CreateNewParkingSpotImage

**Mô tả**: Tạo Parking Spot Image mới

**Request Body**: `CreateNewParkingSpotImageCommand`

**Response**: `ServiceResponse<int>`

**SignalR Event**: `LoadParkingSpotImage`

**Status Codes**:

- 201: Created
- 400: Bad Request
- 500: Internal server error

#### DELETE `/{parkingSpotImageId}`

**Tên**: DeleteParkingSpotImage

**Mô tả**: Xóa Parking Spot Image

**Path Parameters**:

- `parkingSpotImageId` (int): ID của Parking Spot Image

**Response**: `ServiceResponse<string>`

**SignalR Event**: `LoadParkingSpotImage`

**Status Codes**:

- 204: No Content
- 400: Bad Request
- 500: Internal server error

#### PUT `/{parkingSpotImageId}`

**Tên**: UpdateParkingSpotImage

**Mô tả**: Cập nhật Parking Spot Image

**Path Parameters**:

- `parkingSpotImageId` (int): ID của Parking Spot Image

**Request Body**: `UpdateParkingSpotImageCommand`

**Response**: `ServiceResponse<string>`

**SignalR Event**: `LoadParkingSpotImage`

**Status Codes**:

- 204: No Content
- 400: Bad Request
- 500: Internal server error

#### GET `/{parkingId}`

**Tên**: GetListParkingSpotImage

**Mô tả**: Lấy danh sách Parking Spot Image theo Parking ID

**Path Parameters**:

- `parkingId` (int): ID của Parking

**Query Parameters**:

- `pageNo` (int): Số trang
- `pageSize` (int): Kích thước trang

**Authorization**: `[Authorize(Roles = "Manager,Customer,Keeper,Admin")]`

**Response**: `ServiceResponse<IEnumerable<GetListImageByParkingIdResponse>>`

**Status Codes**:

- 200: OK
- 404: Not Found
- 500: Internal server error

---

## 13. Timeline Management

### Controller: `TimelineController`

- **Route**: `api/timeline-management`
- **Authorization**: `[Authorize(Roles = "Manager")]` (một số endpoint cho phép Admin, Staff)

### Endpoints

#### GET `/{parkingPriceId}`

**Tên**: GetListTimelineByParkingPriceId

**Mô tả**: Lấy danh sách Timeline theo Parking Price ID

**Path Parameters**:

- `parkingPriceId` (int): ID của Parking Price

**Query Parameters**:

- `pageNo` (int): Số trang
- `pageSize` (int): Kích thước trang

**Authorization**: `[Authorize(Roles = "Manager,Admin,Staff")]`

**Response**: `ServiceResponse<IEnumerable<GetListTimelineByParkingPriceIdResponse>>`

**Status Codes**:

- 200: OK
- 404: Not Found
- 500: Internal server error

#### POST `/`

**Tên**: CreateNewTimeline

**Mô tả**: Tạo Timeline mới

**Request Body**: `CreateNewTimelineCommand`

**Response**: `ServiceResponse<int>`

**SignalR Event**: `LoadTimelineInManager`

**Status Codes**:

- 201: Created
- 400: Bad Request
- 500: Internal server error

#### DELETE `/{timelineId}`

**Tên**: DisableOrEnableTimeline

**Mô tả**: Vô hiệu hóa hoặc kích hoạt Timeline

**Path Parameters**:

- `timelineId` (int): ID của Timeline

**Response**: `ServiceResponse<string>`

**SignalR Event**: `LoadTimelineInManager`

**Status Codes**:

- 204: No Content
- 400: Bad Request
- 500: Internal server error

#### PUT `/{timelineId}`

**Tên**: UpdateTimeline

**Mô tả**: Cập nhật Timeline

**Path Parameters**:

- `timelineId` (int): ID của Timeline

**Request Body**: `UpdateTimelineCommand`

**Response**: `ServiceResponse<string>`

**SignalR Event**: `LoadTimelineInManager`

**Status Codes**:

- 204: No Content
- 400: Bad Request
- 500: Internal server error

---

## 14. Wallet Management

### Controller: `WalletController`

- **Route**: `api/wallet` hoặc `api/customer/wallet` hoặc `api/manager/wallet`
- **Authorization**: `[Authorize(Roles = "Manager")]`

### Endpoints

#### GET `/customer/wallet/{userId}` hoặc `/manager/wallet/{userId}`

**Tên**: GetWalletByUserId

**Mô tả**: Lấy thông tin ví theo User ID

**Path Parameters**:

- `userId` (int): ID của User/Manager

**Response**: `ServiceResponse<WalletResponse>`

**Status Codes**:

- 200: OK
- 404: Not Found
- 500: Internal server error

#### POST `/wallet/deposit/manager`

**Tên**: DepositToWallet

**Mô tả**: Nạp tiền vào ví của Manager

**Request Body**:

```json
{
  "totalPrice": 0,
  "userId": 0
}
```

**Response**: `ServiceResponse<string>` (URL thanh toán VNPay)

**Status Codes**:

- 200: OK
- 400: Bad Request
- 500: Internal server error

---

## 15. Transaction Management

### Controller: `TransactionController`

- **Route**: `api/customer/transactions`
- **Authorization**: `[Authorize(Roles = "Manager")]`

### Endpoints

#### GET `/customer/transactions/{userId}`

**Tên**: GetTransactionHistoryByUserId

**Mô tả**: Lấy lịch sử giao dịch theo User ID

**Path Parameters**:

- `userId` (int): ID của User/Manager

**Response**: `ServiceResponse<IEnumerable<TransactionResponse>>`

**SignalR Event**: `LoadHistoryInManager`

**Status Codes**:

- 200: OK
- 404: Not Found
- 500: Internal server error

---

## 16. VNPay Management

### Controller: `VNPayController`

- **Route**: `api/vnpay`
- **Authorization**: `[Authorize(Roles = "Manager")]`

### Endpoints

#### GET `/vnpay/user/{userId}`

**Tên**: GetVNPayByUserId

**Mô tả**: Lấy danh sách tài khoản VNPay theo User ID

**Path Parameters**:

- `userId` (int): ID của User/Manager

**Response**: `ServiceResponse<IEnumerable<VNPayResponse>>`

**SignalR Event**: `LoadVnPays`

**Status Codes**:

- 200: OK
- 404: Not Found
- 500: Internal server error

#### POST `/vnpay`

**Tên**: CreateVNPay

**Mô tả**: Tạo tài khoản VNPay mới

**Request Body**:

```json
{
  "tmnCode": "string",
  "hashSecret": "string",
  "userId": 0
}
```

**Response**: `ServiceResponse<int>`

**SignalR Event**: `LoadVnPays`

**Status Codes**:

- 201: Created
- 400: Bad Request
- 500: Internal server error

#### GET `/vnpay/{vnPayId}`

**Tên**: GetVNPayById

**Mô tả**: Lấy thông tin chi tiết tài khoản VNPay theo ID

**Path Parameters**:

- `vnPayId` (int): ID của VNPay

**Response**: `ServiceResponse<VNPayResponse>`

**Status Codes**:

- 200: OK
- 404: Not Found
- 500: Internal server error

#### PUT `/vnpay/{vnPayId}`

**Tên**: UpdateVNPay

**Mô tả**: Cập nhật thông tin tài khoản VNPay

**Path Parameters**:

- `vnPayId` (int): ID của VNPay

**Request Body**:

```json
{
  "vnPayId": 0,
  "tmnCode": "string",
  "hashSecret": "string",
  "userId": 0
}
```

**Response**: `ServiceResponse<string>`

**SignalR Event**: `LoadVnPays`

**Status Codes**:

- 204: No Content
- 400: Bad Request
- 500: Internal server error

#### DELETE `/vnpay/{vnPayId}`

**Tên**: DeleteVNPay

**Mô tả**: Xóa tài khoản VNPay

**Path Parameters**:

- `vnPayId` (int): ID của VNPay

**Response**: `ServiceResponse<string>`

**SignalR Event**: `LoadVnPays`

**Status Codes**:

- 204: No Content
- 400: Bad Request
- 500: Internal server error

---

## 17. Upload Image Management

### Controller: `UploadImageController`

- **Route**: `api/upload-image`
- **Authorization**: `[Authorize(Roles = "Manager")]`

### Endpoints

#### POST `/upload-image`

**Tên**: UploadImage

**Mô tả**: Upload ảnh lên server

**Request Body**: `FormData` với file image

**Response**: `ServiceResponse<string>` (URL của ảnh đã upload)

**Status Codes**:

- 200: OK
- 400: Bad Request
- 500: Internal server error

---

## 18. Device Token Management

### Controller: `DeviceTokenController`

- **Route**: `api/DeviceToken`
- **Authorization**: `[Authorize(Roles = "Manager,Keeper")]`

### Endpoints

#### PUT `/DeviceToken`

**Tên**: UpdateDeviceToken

**Mô tả**: Cập nhật Device Token cho FCM (Firebase Cloud Messaging)

**Request Body**:

```json
{
  "userId": 0,
  "devicetoken": "string"
}
```

**Response**: `ServiceResponse<string>`

**Status Codes**:

- 200: OK
- 400: Bad Request
- 500: Internal server error

---

## 19. Manager Censorship

### Controller: `ManagerCensorshipController`

- **Route**: `api/managers/censorship`
- **Authorization**: `[Authorize(Roles = "Manager")]`

### Endpoints

#### PUT `/managers/censorship/{keeperId}`

**Tên**: UpdateKeeperInfoByManager

**Mô tả**: Cập nhật thông tin Keeper (duyệt hoặc chỉnh sửa) bởi Manager

**Path Parameters**:

- `keeperId` (int): ID của Keeper

**Request Body**:

```json
{
  "name": "string",
  "email": "string",
  "phone": "string",
  "dateOfBirth": "string",
  "gender": "string"
}
```

**Response**: `ServiceResponse<string>`

**Status Codes**:

- 204: No Content
- 400: Bad Request
- 500: Internal server error

---

## CÁC FLOW CHÍNH

### Flow 1: Đăng ký và Quản lý tài khoản Manager

**Mục đích**: Quản lý vòng đời tài khoản Manager từ đăng ký đến hoạt động

**Các bước**:

1. **Đăng ký tài khoản Manager**

   - Endpoint: `POST /api/business-manager-authentication/register`
   - Manager đăng ký tài khoản mới (chờ Admin duyệt)

2. **Đăng nhập**

   - Endpoint: `POST /api/business-manager-authentication`
   - Manager đăng nhập vào hệ thống

3. **Quản lý tài khoản**

   - Cập nhật mật khẩu: `PUT /api/my-manager-account/{managerId}`

4. **Tạo Business Profile**

   - Endpoint: `POST /api/business-profile`
   - Tạo thông tin doanh nghiệp cho Manager

---

### Flow 2: Quản lý Parking

**Mục đích**: Quản lý toàn bộ vòng đời của bãi đỗ xe

**Các bước**:

1. **Tạo Parking mới**

   - Endpoint: `POST /api/parkings/parking`
   - Manager tạo bãi đỗ xe mới (chờ Admin duyệt)

2. **Xem danh sách Parking**

   - Endpoint: `GET /api/parkings?managerId={managerId}`
   - Xem tất cả bãi đỗ xe của Manager

3. **Xem chi tiết Parking**

   - Endpoint: `GET /api/parkings/{parkingId}`
   - Xem thông tin chi tiết bãi đỗ xe

4. **Cập nhật Parking**

   - Cập nhật thông tin: `PUT /api/parkings/parking/{parkingId}`
   - Cập nhật vị trí: `PUT /api/parkings/parking/location/{parkingId}`
   - Cập nhật trạng thái đầy: `PUT /api/parkings/parking/full/{parkingId}`

5. **Quản lý trạng thái Parking**

   - Vô hiệu/kích hoạt: `DELETE /api/parkings/parking/{parkingId}`
   - Vô hiệu theo ngày: `PUT /api/parkings/disable-parking-by-date`
   - Vô hiệu theo ngày giờ: `PUT /api/parkings/disable-parking-by-date-time`
   - Kích hoạt tại ngày: `PUT /api/parkings/enable-disable-parking-at-date`
   - Hủy lịch vô hiệu: `DELETE /api/parkings/cancel-disable-scheduled-parking`

6. **Xem lịch sử vô hiệu hóa**

   - Lịch đã lên lịch: `GET /api/parkings/scheduled-history-disable-parking?parkingId={parkingId}`
   - Lịch đã thành công: `GET /api/parkings/successed-history-disable-parking?parkingId={parkingId}`

---

### Flow 3: Thiết lập Parking (Floor, Slot, Price)

**Mục đích**: Thiết lập cấu trúc và giá cho bãi đỗ xe

**Các bước**:

1. **Quản lý Floor**

   - Tạo Floor: `POST /api/floors/floor`
   - Xem danh sách: `GET /api/floors/parking/{parkingId}`
   - Cập nhật: `PUT /api/floors/floor/{floorId}`
   - Vô hiệu/kích hoạt: `DELETE /api/floors/floor/{floorId}`

2. **Quản lý Parking Slot**

   - Tạo Slot: `POST /api/parkingSlot/create`
   - Xem danh sách: `GET /api/parkingSlot/floor/{floorId}`
   - Cập nhật: `PUT /api/parkingSlot`

3. **Quản lý Parking Price**

   - Tạo Price: `POST /api/parking-price/create`
   - Xem danh sách: `GET /api/parking-price`
   - Vô hiệu/kích hoạt: `PUT /api/parking-price/disable-or-enable-parking-price`

4. **Quản lý Parking Has Price**

   - Tạo: `POST /api/parkingHasPrice`
   - Xem danh sách: `GET /api/parkingHasPrice/getlistparkinghasprice`
   - Xem chi tiết: `GET /api/parkingHasPrice/detail/{id}`
   - Cập nhật: `PUT /api/parkingHasPrice`
   - Xóa: `DELETE /api/parkingHasPrice` hoặc `DELETE /api/parkingHasPrice/v2/{parkingId}/{parkingPriceId}`

5. **Quản lý Timeline**

   - Tạo: `POST /api/timeline-management`
   - Xem danh sách: `GET /api/timeline-management/{parkingPriceId}`
   - Cập nhật: `PUT /api/timeline-management/{timelineId}`
   - Vô hiệu/kích hoạt: `DELETE /api/timeline-management/{timelineId}`

6. **Quản lý Parking Spot Image**

   - Tạo: `POST /api/parking-spot-image`
   - Xem danh sách: `GET /api/parking-spot-image/{parkingId}`
   - Cập nhật: `PUT /api/parking-spot-image/{parkingSpotImageId}`
   - Xóa: `DELETE /api/parking-spot-image/{parkingSpotImageId}`

---

### Flow 4: Quản lý Booking

**Mục đích**: Quản lý các đặt chỗ của khách hàng

**Các bước**:

1. **Xem danh sách Booking**

   - Theo Manager: `GET /api/booking-management/request/{managerId}`
   - Theo Parking: `GET /api/booking-management/parkings/{parkingId}`

2. **Xem chi tiết Booking**

   - Endpoint: `GET /api/booking-management/{bookingId}`

3. **Xử lý Booking**

   - Duyệt Booking: `POST /api/booking-management/approve-booking`
   - Check out: `PUT /api/booking-management/check-out`
   - Hoàn thành: `PUT /api/booking-management/done`

---

### Flow 5: Dashboard & Thống kê

**Mục đích**: Xem tổng quan và thống kê hoạt động

**Các bước**:

1. **Thống kê Booking**

   - Biểu đồ tròn (theo Manager): `GET /api/chart/pie/done-cancel-booking?managerId={managerId}`
   - Biểu đồ tròn (theo Parking): `GET /api/chart/pie/parkings/{parkingId}/done-cancel-booking`

2. **Thống kê Doanh thu**

   - Theo Manager: `GET /api/chart/line/month-or-week-revenue?managerId={managerId}&week={week}&month={month}`
   - Theo Parking: `GET /api/chart/line/parkings/{parkingId}/month-or-week-revenue?week={week}&month={month}`

3. **Thống kê Card**

   - Theo Manager: `GET /api/chart/card/statistic-card?managerId={managerId}`
   - Theo Parking: `GET /api/chart/card/parkings/{parkingId}/statistic-card`

---

### Flow 6: Quản lý Keeper Account

**Mục đích**: Quản lý tài khoản Keeper thuộc Manager

**Các bước**:

1. **Tạo tài khoản Keeper**

   - Endpoint: `POST /api/keeper-account-management/register`

2. **Xem danh sách Keeper**

   - Endpoint: `GET /api/keeper-account-management?managerId={managerId}`

3. **Xem chi tiết Keeper**

   - Endpoint: `GET /api/keeper-account-management/{userId}`

4. **Quản lý tài khoản Keeper**

   - Vô hiệu/kích hoạt: `DELETE /api/keeper-account-management/{keeperId}`
   - Cập nhật thông tin: `PUT /api/managers/censorship/{keeperId}`

---

### Flow 7: Quản lý Ví và Giao dịch

**Mục đích**: Quản lý ví và lịch sử giao dịch của Manager

**Các bước**:

1. **Xem thông tin ví**

   - Endpoint: `GET /api/customer/wallet/{userId}` hoặc `GET /api/manager/wallet/{userId}`

2. **Nạp tiền vào ví**

   - Endpoint: `POST /api/wallet/deposit/manager`
   - Tạo URL thanh toán VNPay và redirect user

3. **Xem lịch sử giao dịch**

   - Endpoint: `GET /api/customer/transactions/{userId}`

---

### Flow 8: Quản lý VNPay

**Mục đích**: Quản lý tài khoản VNPay để thanh toán

**Các bước**:

1. **Xem danh sách VNPay**

   - Endpoint: `GET /api/vnpay/user/{userId}`

2. **Tạo tài khoản VNPay**

   - Endpoint: `POST /api/vnpay`

3. **Cập nhật tài khoản VNPay**

   - Endpoint: `PUT /api/vnpay/{vnPayId}`

4. **Xóa tài khoản VNPay**

   - Endpoint: `DELETE /api/vnpay/{vnPayId}`

---

### Flow 9: Upload Ảnh

**Mục đích**: Upload ảnh cho các tính năng (avatar, parking images, etc.)

**Các bước**:

1. **Upload ảnh**

   - Endpoint: `POST /api/upload-image`
   - Sử dụng `FormData` với file image
   - Nhận về URL ảnh đã upload

---

## SignalR Events

Hệ thống sử dụng SignalR để real-time update các danh sách khi có thay đổi. Các event được gửi đến tất cả clients:

| Event Name                                     | Mô tả                              | Kích hoạt khi                           |
| ---------------------------------------------- | ---------------------------------- | --------------------------------------- |
| `LoadParkingInAdmin`                           | Cập nhật danh sách Parking         | Tạo/cập nhật/vô hiệu Parking            |
| `LoadRequestRegisterCensorshipManagerAccounts` | Cập nhật yêu cầu đăng ký           | Đăng ký tài khoản Manager mới           |
| `LoadBusinessProfileInAdmin`                   | Cập nhật Business Profile          | Tạo Business Profile                    |
| `LoadHistoryInManager`                         | Cập nhật lịch sử Booking/giao dịch | Check out Booking hoặc có giao dịch mới |
| `LoadFloorInManager`                           | Cập nhật danh sách Floor           | Tạo/cập nhật/vô hiệu Floor              |
| `LoadKeeperAccounts`                           | Cập nhật danh sách Keeper          | Tạo/vô hiệu tài khoản Keeper            |
| `LoadParkingPrice`                             | Cập nhật danh sách Parking Price   | Tạo/vô hiệu Parking Price               |
| `LoadParkingHasPrice`                          | Cập nhật Parking Has Price         | Tạo/cập nhật/xóa Parking Has Price      |
| `LoadParkingSlot`                              | Cập nhật danh sách Parking Slot    | Tạo/cập nhật Parking Slot               |
| `LoadParkingSpotImage`                         | Cập nhật Parking Spot Image        | Tạo/cập nhật/xóa Parking Spot Image     |
| `LoadTimelineInManager`                        | Cập nhật danh sách Timeline        | Tạo/cập nhật/vô hiệu Timeline           |
| `LoadVnPays`                                   | Cập nhật danh sách VNPay           | Tạo/cập nhật/xóa tài khoản VNPay        |

---

## Response Format

Tất cả các API đều trả về format chuẩn `ServiceResponse<T>`:

```json
{
  "success": true,
  "statusCode": 200,
  "message": "Thành công",
  "data": {
    // Response data
  }
}
```

**Các Status Code phổ biến**:

- `200`: OK - Thành công
- `201`: Created - Tạo mới thành công
- `204`: No Content - Cập nhật/xóa thành công
- `400`: Bad Request - Lỗi validation hoặc request không hợp lệ
- `404`: Not Found - Không tìm thấy resource
- `500`: Internal Server Error - Lỗi server

---

## Authentication & Authorization

- Hầu hết các API yêu cầu `[Authorize(Roles = "Manager")]`
- Một số API cho phép nhiều role:
  - `[Authorize(Roles = "Manager,Admin")]`
  - `[Authorize(Roles = "Manager,Keeper")]`
  - `[Authorize(Roles = "Manager,Customer")]`
  - `[Authorize(Roles = "Manager,Admin,Staff")]`
  - `[Authorize(Roles = "Manager,Customer,Keeper,Admin")]`
- API đăng nhập và đăng ký không yêu cầu authentication

---

## Notes

1. **Phân trang**: Hầu hết các API danh sách đều hỗ trợ phân trang với `pageNo` và `pageSize`
2. **SignalR**: Các API thay đổi dữ liệu sẽ gửi SignalR event để cập nhật real-time
3. **Validation**: Các Command đều có validation riêng
4. **Error Handling**: Tất cả API đều có try-catch và trả về error message phù hợp
5. **Response Message**: Message thành công thường là "Thành công"
6. **Parking Setup Flow**: Quy trình thiết lập Parking bao gồm: Tạo Parking → Tạo Floor → Tạo Parking Slot → Tạo Parking Price → Tạo Parking Has Price → Tạo Timeline
7. **Booking Flow**: Quy trình xử lý Booking: Duyệt Booking → Check In (Keeper) → Check Out → Done
8. **Parking Disable**: Manager có thể vô hiệu hóa Parking theo nhiều cách: ngay lập tức, theo ngày, theo ngày giờ, và có thể hủy lịch đã lên

---

**Ngày tạo**: 2024
**Version**: 1.0
