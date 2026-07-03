import { useEffect, useState } from "react";
import { Col, Row } from "react-bootstrap";
import PageHeader from "src/components/PageHeader";
import { headersAdmin } from "src/config/navigation";
import RewardsServices from "src/Services/rewards.service";
import Heading from 'src/components/common/Heading';
import TransactionList from "src/components/common/TransactionList";
interface pageControl {
  hasNextPage?: boolean;
  hasPrevPage?: boolean;
  nextPage?: number | null;
  page: number | null;
  perPage: number | null;
  prevPage?: number | null;
  totalPages?: number | null;
}

const Transactions = () => {
  const [user, setUser] = useState<any>(null);
  const [transactions, setTransactions] = useState<any[]>([]);
  const [usersState, setUsersState] = useState<
    "idle" | "fetching" | "failed" | "success" | "error"
  >("idle");

  const [paginate, setPaginate] = useState<pageControl>({
    page: 1,
    perPage: 10,
  });

  const getUsers = async (page: number | null) => {
    try {

      setUsersState(() => "fetching");
      let pages = page ? page : paginate.page;
      const { data } = await RewardsServices.getRewardsPage(
        paginate.perPage,
        pages
      );
      setPaginate(data.data.pagination);
      setUser(data.data.user);
      setTransactions(data.data.transactions);
    } catch (e) {
      setUsersState(() => "error");
    }
  };

  useEffect(() => {
    getUsers(null);
  }, []);

  return (
    <>
      <Row>
        <Col md={12}>
            <PageHeader headers={headersAdmin} />
        </Col>
      </Row>

      <Row>
        <Col>
            <Heading label="Transactions" />
          <div style={{ height: "86vh", overflowY: "auto" }}>
            <div className="d-flex mt-3 justify-content-between">
              <Heading label="Sender" />
              <Heading label="Points" />
              <Heading label="Receiver" />
            </div>
            <div>
              {transactions?.map((curr, idx) => {
                return (
                  <TransactionList
                    createdAt={curr?.createdAt ? curr?.createdAt : curr?.date}
                    type={curr.type}
                    amount={curr.amount}
                    sender={curr.sender}
                    receiver={curr.receiver}
                    key={idx}
                  />
                );
              })}
            </div>
          </div>
        </Col>
      </Row>
    </>
  );
};

export default Transactions;
